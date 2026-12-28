// Menggabungkan bagian-bagian di web/bagian menjadi satu halaman: web/index.html
use std::fs;

const JS: [&str; 8] = ["1-data", "2-halaman", "3-surat-contoh", "3-detail-surat", "4-penjelasan", "4-belajar", "4-tanya", "5-aksi"];

fn main() {
    println!("cargo:rerun-if-changed=web/bagian");
    println!("cargo:rerun-if-changed=web/index.html");
    let baca = |n: &str| {
        fs::read_to_string(format!("web/bagian/{n}"))
            .unwrap_or_else(|e| panic!("web/bagian/{n}: {e}"))
            .replace("\r\n", "\n")
    };
    let mut hasil = baca("kepala.html");
    hasil.push_str("<script>{\n");
    for n in JS {
        hasil.push_str(&baca(&format!("{n}.js")));
        hasil.push('\n');
    }
    hasil.push_str("}</script></body></html>\n");
    // Tulis hanya kalau berubah, supaya tidak merakit ulang terus.
    if fs::read_to_string("web/index.html").ok().as_deref() != Some(&hasil) {
        fs::write("web/index.html", hasil).expect("gagal menulis web/index.html");
    }
}
