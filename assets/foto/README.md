# Folder foto

Taruh foto di folder ini dengan nama file persis seperti daftar di bawah. Foto otomatis muncul di kartu yang sesuai. Kalau file belum ada, kartu tampil tanpa foto (tidak rusak).

Aturan (lihat CLAUDE.md):
- Hanya foto milik sendiri atau yang sudah diizinkan pengurus.
- Jangan menampilkan wajah umat yang sedang bersembahyang.
- Format WebP, sekitar 1200×800 px (rasio 3:2), usahakan < 200 KB.
- Setelah memasang foto, cek teks `alt` di HTML agar sesuai isi foto.

| Nama file | Tampil di | Status |
|---|---|---|
| hero.webp | Latar banner semua halaman (`fotoHero` di `pengaturan.js`) | ✅ |
| keunikan-arsitektur.webp | tentang.html, Keunikan: Arsitektur | ✅ |
| sejarah-peresmian.webp | sejarah.html, kartu April 2004 (prasasti peresmian) | ✅ |
| panduan-masuk.webp | panduan.html, Tata Cara Memasuki | ✅ |
| panduan-etika.webp | panduan.html, Etika (papan aturan resmi pengelola) | ✅ |
| galeri-*.webp (10 foto) | tentang.html, bagian Galeri | ✅ |
| lokasi-gerbang-masuk.webp | lokasi.html, di atas daftar alamat | ✅ |
| keunikan-ketinggian.webp | tentang.html, Keunikan: Ketenangan di ketinggian | ✅ |
| keunikan-toleransi.webp | tentang.html, Keunikan: Ruang toleransi | belum |
| fasilitas-parkir.webp | tentang.html, Fasilitas: Parkir & toilet | belum |
| fasilitas-kamen.webp | tentang.html, Fasilitas: Kamen & selendang | belum |
| fasilitas-kantin.webp | tentang.html, Fasilitas: Kantin | belum |
| fasilitas-perpustakaan.webp | tentang.html, Fasilitas: Perpustakaan | belum |
| fasilitas-aula.webp | tentang.html, Fasilitas: Aula | belum |
| fasilitas-phdi.webp | tentang.html, Fasilitas: Sekretariat PHDI | belum |
| kegiatan-hari-raya.webp | tentang.html, Kegiatan: hari raya | belum |
| kegiatan-seni.webp | tentang.html, Kegiatan: seni & budaya | belum |
| kegiatan-yoga.webp | tentang.html, Kegiatan: yoga & sosial | belum |
| panduan-pakaian.webp | panduan.html, Aturan Berpakaian (contoh orang memakai kain/selendang, tanpa wajah umat yang sembahyang) | belum |
| panduan-akses.webp | panduan.html, Akses & Aksesibilitas (sementara: gapura masuk) | ✅ |

Galeri: untuk menambah foto, tambahkan satu baris `<figure class="galeri-item">` di bagian Galeri pada tentang.html.

Jangan memakai foto dengan watermark/logo pihak lain (misalnya hotel atau media): itu bukan foto milik tim.
