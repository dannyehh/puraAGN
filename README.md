# Website Pura Agung Giri Natha Semarang

Website informasi Pura Agung Giri Natha, Jalan Sumbing No. 12, Gajahmungkur, Semarang.
Proyek PBL Character Building Agama, BINUS Semarang, kelompok LB95 (SDG 17).

Situs statis biasa: HTML, CSS, dan JavaScript tanpa framework dan tanpa build step.

## Isi folder

```
├── index.html          Beranda
├── tentang.html        Profil, Tri Mandala, fasilitas, kegiatan
├── sejarah.html        Timeline sejarah
├── panduan.html        Panduan berkunjung
├── kalender.html       Kalender hari raya 2027
├── lokasi.html         Peta, kontak, formulir rencana kunjungan
├── 404.html            Halaman bila alamat tidak ditemukan
├── pengaturan.js       ← DATA YANG BOLEH DIUBAH TIM (kontak, kalender)
├── css/style.css       Tampilan semua halaman
├── js/main.js          Program website (tidak perlu diubah)
└── assets/foto/        Foto; daftar nama file ada di assets/foto/README.md
```

## Mengubah isi

| Mau mengubah | Buka file |
|---|---|
| Nomor WhatsApp, Instagram, email | `pengaturan.js`, bagian `kontak` |
| Agenda kalender | `pengaturan.js`, bagian `KALENDER` |
| Foto | taruh file `.webp` di `assets/foto/` sesuai nama di README-nya |
| Teks halaman | file `.html` halaman tersebut |
| Menu atau footer | **semua** file `.html` (header dan footer disalin di tiap halaman) |

Di `pengaturan.js`, ubah hanya teks di dalam tanda kutip `"..."`. Jangan hapus tanda kutip, koma, atau kurung.

## Aturan isi

- Fakta hanya dari knowledge base kelompok. Yang belum pasti jangan ditulis sebagai pasti.
- Pura adalah tempat ibadah aktif: gunakan bahasa informasi dan panduan, bukan promosi wisata.
- Jangan mengarang jam, kontak, angka, atau makna ritual.
- Foto hanya milik sendiri atau yang sudah diizinkan pengurus. Jangan menampilkan wajah umat yang sedang bersembahyang.
- Nomor kontak pengurus hanya dipasang setelah ada izin mereka.

## Melihat dan memasang

- Lihat di komputer: buka `index.html` di browser.
- Deploy: push ke branch `main`, lalu Netlify memperbarui situs (bila repo sudah terhubung ke Netlify). Bila tidak, unggah ulang folder ini di Netlify.
- Sebelum merge, cek tampilan di HP (lebar 360px) dan di desktop.

## Tim

Caroline Fiona Budi, Christian Miracle Handoyo Putra, Daniel Yehuda, Devara Audrich Prayogo, Glendy Lysander Lioe, Jeshua Immanuel Widjaja, Joseph Rafael Lienandi.
