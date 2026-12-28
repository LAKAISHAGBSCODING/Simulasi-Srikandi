# Simulasi Srikandi

## [Buka simulasinya di sini](https://lakaishagbscoding.github.io/Simulasi-Srikandi/)

Langsung jalan di browser laptop atau HP, tanpa akun dan tanpa memasang apa pun.

Latihan memakai alur surat dan arsip kantor pemerintah, dengan 7 peran, 13 misi, dan panduan lengkap. Setiap misi punya surat atau dokumen contoh yang bisa dibaca. Ada juga tanya jawab per peran yang jalan tanpa AI dan tanpa internet.

Lewat **Belajar per akses**, kamu mengisi nama dan mencentang akses yang mau dipelajari, lalu langsung masuk ke simulasinya. Surat, tugas, dan misinya menyesuaikan akses itu. Penjelasan tiap halaman punya tiga pilihan (Mati, Singkat, Detail), dan daftar misi bisa disembunyikan.

**Ini bukan aplikasi resmi.** Aplikasi aslinya, SRIKANDI, dibuat oleh Arsip Nasional Republik Indonesia (ANRI) bersama Kementerian PANRB, Kementerian Kominfo (sekarang Komdigi), dan BSSN. Semua nama dan surat di sini hanya contoh. Jangan masukkan data asli.

## Cara membuka

Paling gampang lewat tautan di atas. Untuk memakainya tanpa internet, unduh repo ini lalu pilih salah satu:

1. **Tanpa memasang apa pun:** klik dua kali `web/index.html`.
2. **Memakai Rust:** jalankan `cargo run --release` di folder ini.
3. **Memakai file .exe:** buka tab Actions di GitHub, pilih proses terakhir yang berhasil, lalu unduh `simulasi-alur-surat-windows`.

Versi Rust tidak butuh internet dan berhenti sendiri sekitar 3 menit setelah jendelanya ditutup.

## Pindah perangkat

Di versi web atau `web/index.html`, pakai tombol **Pindah ke perangkat lain** di bagian bawah halaman.

Versi Rust menyimpan progres ke `progres.json` di folder tempat program dijalankan. Tutup simulasinya, lalu salin file itu ke folder yang sama di perangkat tujuan.

## Isi folder

| Bagian | Isinya |
|---|---|
| `web/bagian/kepala.html` | Tampilan dan warna |
| `web/bagian/1-data.js` | Peran, menu, misi, surat contoh |
| `web/bagian/2-halaman.js` | Halaman daftar dan pengaturan |
| `web/bagian/3-surat-contoh.js` | Isi surat contoh dan petunjuk misi |
| `web/bagian/3-detail-surat.js` | Detail surat, formulir, konfirmasi |
| `web/bagian/4-penjelasan.js` | Panduan lengkap |
| `web/bagian/4-belajar.js` | Belajar per akses, penjelasan di setiap halaman, tombol misi |
| `web/bagian/4-tanya.js` | Tanya jawab otomatis, mencari jawaban di panduan |
| `web/bagian/5-aksi.js` | Aturan dan tombol |
| `web/index.html` | Gabungan semuanya, dibuat otomatis oleh `build.rs` |
| `src/main.rs` | Program Rust |

Ubah file di `web/bagian`, jangan `web/index.html`, karena akan tertimpa saat dirakit.
