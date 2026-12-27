// Simulasi alur surat, versi ringan tanpa internet.
//
// Program ini membuka satu halaman web di 127.0.0.1 (hanya bisa diakses dari
// komputer ini) dan menyimpan progres ke progres.json di folder tempat program
// dijalankan. Program berhenti sendiri setelah jendelanya ditutup.
#![windows_subsystem = "windows"]

use std::fs;
use std::io::{self, BufRead, BufReader, Read, Write};
use std::net::{TcpListener, TcpStream};
use std::process::{exit, Command};
use std::sync::atomic::{AtomicU64, Ordering::Relaxed};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, Instant};

const HALAMAN: &str = include_str!("../web/index.html");
const HOST: &str = "127.0.0.1:47821";
const ALAMAT: &str = "http://127.0.0.1:47821";
const FILE: &str = "progres.json";
const BATAS_ISI: usize = 4 * 1024 * 1024;
/// Halaman memberi kabar tiap 20 detik. Tab di latar belakang bisa melambat
/// sampai semenit sekali, jadi tunggu lebih lama sebelum berhenti.
const BATAS_DIAM: u64 = 180;

struct Status {
    mulai: Instant,
    kabar: AtomicU64,
    file: Mutex<()>,
}

fn main() {
    let penerima = match TcpListener::bind(HOST) {
        Ok(p) => p,
        // Sudah jalan: cukup buka jendelanya lagi.
        Err(e) if e.kind() == io::ErrorKind::AddrInUse => return buka(),
        Err(e) => {
            eprintln!("Tidak bisa memakai {HOST}: {e}");
            exit(1);
        }
    };
    let status = Arc::new(Status {
        mulai: Instant::now(),
        kabar: AtomicU64::new(0),
        file: Mutex::new(()),
    });

    let s = Arc::clone(&status);
    thread::spawn(move || loop {
        thread::sleep(Duration::from_secs(10));
        if s.mulai.elapsed().as_secs().saturating_sub(s.kabar.load(Relaxed)) > BATAS_DIAM {
            let _kunci = s.file.lock(); // jangan berhenti saat sedang menyimpan
            exit(0);
        }
    });

    buka();
    for koneksi in penerima.incoming().flatten() {
        let s = Arc::clone(&status);
        thread::spawn(move || {
            let _ = layani(koneksi, &s);
        });
    }
}

fn layani(mut koneksi: TcpStream, s: &Status) -> io::Result<()> {
    koneksi.set_read_timeout(Some(Duration::from_secs(10)))?;
    let mut baca = BufReader::new(koneksi.try_clone()?).take(16 * 1024);
    let mut baris = String::new();
    baca.read_line(&mut baris)?;
    let mut kata = baris.split_whitespace();
    let (metode, jalur) = (
        kata.next().unwrap_or("").to_string(),
        kata.next().unwrap_or("").to_string(),
    );

    let (mut host, mut asal, mut panjang) = (String::new(), String::new(), 0usize);
    loop {
        let mut b = String::new();
        if baca.read_line(&mut b)? == 0 || b.trim().is_empty() {
            break;
        }
        if let Some((nama, isi)) = b.split_once(':') {
            let isi = isi.trim();
            match nama.to_ascii_lowercase().as_str() {
                "host" => host = isi.to_string(),
                "origin" => asal = isi.to_string(),
                "content-length" => panjang = isi.parse().unwrap_or(usize::MAX),
                _ => {}
            }
        }
    }

    // Tolak situs lain yang mencoba membaca atau mengubah progres.
    if host != HOST || (metode == "POST" && asal != ALAMAT) {
        return balas(&mut koneksi, "403 Forbidden", "text/plain", b"");
    }
    s.kabar.store(s.mulai.elapsed().as_secs(), Relaxed);

    match (metode.as_str(), jalur.split('?').next().unwrap_or("")) {
        ("GET", "/") => balas(&mut koneksi, "200 OK", "text/html; charset=utf-8", HALAMAN.as_bytes()),
        ("GET", "/progres") => {
            let isi = {
                let _kunci = s.file.lock();
                fs::read(FILE).unwrap_or_else(|_| b"null".to_vec())
            };
            balas(&mut koneksi, "200 OK", "application/json", &isi)
        }
        ("POST", "/progres") => {
            if panjang > BATAS_ISI {
                return balas(&mut koneksi, "413 Content Too Large", "text/plain", b"");
            }
            let mut isi = vec![0; panjang];
            baca.set_limit(panjang as u64);
            baca.read_exact(&mut isi)?;
            let hasil = {
                let _kunci = s.file.lock();
                simpan(&isi)
            };
            let kode = if hasil.is_ok() { "204 No Content" } else { "500 Internal Server Error" };
            balas(&mut koneksi, kode, "text/plain", b"")
        }
        ("POST", "/hidup") => balas(&mut koneksi, "204 No Content", "text/plain", b""),
        _ => balas(&mut koneksi, "404 Not Found", "text/plain", b""),
    }
}

/// Tulis ke file sementara dulu, supaya progres lama tidak rusak kalau gagal.
fn simpan(isi: &[u8]) -> io::Result<()> {
    let sementara = format!("{FILE}.tmp");
    fs::write(&sementara, isi)?;
    fs::rename(&sementara, FILE)
}

fn balas(k: &mut TcpStream, kode: &str, jenis: &str, isi: &[u8]) -> io::Result<()> {
    write!(
        k,
        "HTTP/1.1 {kode}\r\nContent-Type: {jenis}\r\nContent-Length: {}\r\n\
         Cache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\n\
         X-Frame-Options: DENY\r\nConnection: close\r\n\r\n",
        isi.len()
    )?;
    k.write_all(isi)?;
    k.flush()
}

/// Buka jendela Edge tanpa tab. Kalau Edge tidak ada, pakai browser bawaan.
#[cfg(windows)]
fn buka() {
    for folder in ["ProgramFiles(x86)", "ProgramFiles"] {
        if let Some(f) = std::env::var_os(folder) {
            let edge = std::path::Path::new(&f).join(r"Microsoft\Edge\Application\msedge.exe");
            if edge.is_file() && Command::new(edge).arg(format!("--app={ALAMAT}")).spawn().is_ok() {
                return;
            }
        }
    }
    let _ = Command::new("explorer").arg(ALAMAT).spawn();
}

#[cfg(target_os = "macos")]
fn buka() {
    let _ = Command::new("open").arg(ALAMAT).spawn();
}

#[cfg(not(any(windows, target_os = "macos")))]
fn buka() {
    let _ = Command::new("xdg-open").arg(ALAMAT).spawn();
}
