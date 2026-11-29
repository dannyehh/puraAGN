/* =====================================================================
   PENGATURAN WEBSITE — file ini boleh diubah oleh tim (dipakai semua halaman)
   ---------------------------------------------------------------------
   Ubah teks di antara tanda kutip "...", lalu simpan dan muat ulang
   halaman. Jangan menghapus tanda kutip, koma, atau tanda kurung.
   ===================================================================== */
const CONFIG = {
  // Foto latar bagian atas (opsional). Kosongkan "" untuk memakai ilustrasi.
  // Contoh: "assets/foto/hero.webp"
  fotoHero: "assets/foto/hero.webp",

  kontak: {
    alamat: "Jalan Sumbing No. 12, Kelurahan Bendungan, Kecamatan Gajahmungkur, Kota Semarang, Jawa Tengah",
    petaKataKunci: "Pura Agung Giri Natha, Jalan Sumbing, Semarang",
    // Kanal berikut otomatis tampil bila diisi; biarkan "" bila belum ada.
    whatsapp: "",        // format 628xxxxxxxxxx (tanpa + dan spasi)
    whatsappTampil: "",  // nomor untuk ditampilkan, mis. 0812-xxxx-xxxx
    instagram: "",       // nama akun tanpa @
    email: ""
  }
};

/* =====================================================================
   KALENDER HARI RAYA & KEGIATAN 2027 (Pura Agung Giri Natha)
   ---------------------------------------------------------------------
   Satu baris { ... } = satu agenda.
     tanggal    : "TAHUN-BULAN-TANGGAL", contoh "2027-03-08"
     judul      : nama agenda
     jenis      : "hari-raya" | "purnama" | "tilem" | "kegiatan"
     waktu      : jam (boleh "")
     keterangan : catatan singkat (boleh "")
   Sumber: kalenderbali.org; Nyepi sesuai SKB hari libur nasional 2027.
   ===================================================================== */
const KALENDER = [
  { tanggal: "2027-01-06", judul: "Hari Raya Siwaratri", jenis: "hari-raya", waktu: "", keterangan: "Malam perenungan diri." },
  { tanggal: "2027-01-07", judul: "Tilem Kepitu", jenis: "tilem", waktu: "", keterangan: "" },
  { tanggal: "2027-01-13", judul: "Hari Raya Galungan", jenis: "hari-raya", waktu: "", keterangan: "Perayaan kemenangan dharma atas adharma." },
  { tanggal: "2027-01-22", judul: "Purnama Kewulu", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-01-23", judul: "Hari Raya Kuningan", jenis: "hari-raya", waktu: "", keterangan: "Sepuluh hari setelah Galungan." },
  { tanggal: "2027-02-06", judul: "Tilem Kewulu", jenis: "tilem", waktu: "", keterangan: "" },
  { tanggal: "2027-02-20", judul: "Purnama Kesanga", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-03-07", judul: "Tilem Kesanga", jenis: "tilem", waktu: "", keterangan: "Sehari sebelum Nyepi. Umat Hindu Kota Semarang menyelenggarakan Tawur Agung Kesanga di Pura Agung Giri Natha pada hari ini." },
  { tanggal: "2027-03-08", judul: "Hari Suci Nyepi, Tahun Baru Saka 1949", jenis: "hari-raya", waktu: "", keterangan: "Umat Hindu melaksanakan Catur Brata Penyepian." },
  { tanggal: "2027-03-22", judul: "Purnama Kedasa", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-04-06", judul: "Tilem Kedasa", jenis: "tilem", waktu: "", keterangan: "" },
  { tanggal: "2027-04-20", judul: "Purnama Jiyestha", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-05-05", judul: "Tilem Jiyestha", jenis: "tilem", waktu: "", keterangan: "" },
  { tanggal: "2027-05-20", judul: "Purnama Mala Jiyestha", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-06-04", judul: "Tilem Mala Jiyestha", jenis: "tilem", waktu: "", keterangan: "" },
  { tanggal: "2027-06-19", judul: "Purnama Sadha", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-07-03", judul: "Tilem Sadha", jenis: "tilem", waktu: "", keterangan: "" },
  { tanggal: "2027-07-18", judul: "Purnama Kasa", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-08-02", judul: "Tilem Kasa", jenis: "tilem", waktu: "", keterangan: "" },
  { tanggal: "2027-08-11", judul: "Hari Raya Galungan", jenis: "hari-raya", waktu: "", keterangan: "Perayaan kemenangan dharma atas adharma." },
  { tanggal: "2027-08-17", judul: "Purnama Karo", jenis: "purnama", waktu: "", keterangan: "" },
  { tanggal: "2027-08-21", judul: "Hari Raya Kuningan", jenis: "hari-raya", waktu: "", keterangan: "Sepuluh hari setelah Galungan." },
  { tanggal: "2027-08-31", judul: "Tilem Karo", jenis: "tilem", waktu: "", keterangan: "" }
];
