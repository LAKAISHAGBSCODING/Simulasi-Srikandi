# Simulasi Srikandi

## [Buka simulasinya di sini](https://lakaishagbscoding.github.io/Simulasi-Srikandi/)

Langsung jalan di browser laptop atau HP, tanpa akun dan tanpa memasang apa pun.

Latihan memakai alur surat dan arsip kantor pemerintah, dengan 7 peran, 13 misi, dan penjelasan dari nol.

**Ini bukan aplikasi resmi.** Aplikasi aslinya, SRIKANDI, dibuat oleh Arsip Nasional Republik Indonesia (ANRI) bersama Kementerian PANRB, Kementerian Kominfo (sekarang Komdigi), dan BSSN. Semua nama dan surat di sini hanya contoh. Jangan masukkan data asli.

## Cara membuka

Paling gampang lewat tautan di atas. Untuk memakainya tanpa internet, unduh repo ini lalu pilih salah satu:

1. **Tanpa memasang apa pun:** klik dua kali `web/index.html`.
2. **Memakai Rust:** jalankan `cargo run --release` di folder ini.
3. **Memakai file .exe:** buka tab Actions di GitHub, pilih proses terakhir yang berhasil, lalu unduh `simulasi-alur-surat-windows`.

Versi Rust tidak butuh internet dan berhenti sendiri sekitar 3 menit setelah jendelanya ditutup.

## Pindah laptop

Versi Rust menyimpan progres ke `progres.json` di folder tempat program dijalankan. Kalau dijalankan dengan `cargo run`, filenya ada di folder ini, jadi bisa ikut di-commit. Repo ini publik, jadi progresnya juga bisa dilihat orang lain.

Sebelum pindah:

    git add -A
    git commit -m "Simpan progres"
    git push

Di laptop satunya, tutup simulasinya dulu, lalu:

    git pull
    cargo run --release

Kalau memakai versi web atau `web/index.html`, pakai tombol **Pindah ke laptop lain** di bagian bawah halaman.

## Isi folder

| Bagian | Isinya |
|---|---|
| `web/bagian/kepala.html` | Tampilan dan warna |
| `web/bagian/1-data.js` | Peran, menu, misi, surat contoh |
| `web/bagian/2-halaman.js` | Halaman daftar dan pengaturan |
| `web/bagian/3-detail-surat.js` | Detail surat, formulir, konfirmasi |
| `web/bagian/4-penjelasan.js` | Penjelasan dari nol |
| `web/bagian/5-aksi.js` | Aturan dan tombol |
| `web/index.html` | Gabungan semuanya, dibuat otomatis oleh `build.rs` |
| `src/main.rs` | Program Rust |

Ubah file di `web/bagian`, jangan `web/index.html`, karena akan tertimpa saat dirakit.
