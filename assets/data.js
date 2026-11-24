/* =====================================================================
   PENGATURAN WEBSITE (dipakai semua halaman)
   ---------------------------------------------------------------------
   Ubah teks di antara tanda kutip "...", lalu simpan dan muat ulang
   halaman. Jangan menghapus tanda kutip, koma, atau tanda kurung.
   ===================================================================== */
const CONFIG = {
  // Foto latar bagian atas (opsional). Kosongkan "" untuk memakai ilustrasi.
  // Contoh: "assets/foto/hero.webp"
  fotoHero: "",

  kontak: {
    alamat: "Jalan Sumbing No. 12, Kelurahan Bendungan, Kecamatan Gajahmungkur, Kota Semarang, Jawa Tengah",
    petaKataKunci: "Pura Agung Giri Natha, Jalan Sumbing, Semarang",
    // Kanal berikut otomatis tampil bila diisi; biarkan "" bila belum ada.
    whatsapp: "",        // format 628xxxxxxxxxx (tanpa + dan spasi)
    whatsappTampil: "",  // nomor untuk ditampilkan, mis. 0812-xxxx-xxxx
    instagram: "",       // nama akun tanpa @
    email: ""
  },

  // Direktori pura. Kolom "id" dipakai pada KALENDER. Kolom kosong "" tidak ditampilkan.
  // "foto": foto pura (opsional). Bila file belum ada, foto otomatis tidak ditampilkan.
  direktori: [
    { id: "giri-natha", nama: "Pura Agung Giri Natha", utama: true,
      alamat: "Jalan Sumbing No. 12, Kel. Bendungan, Kec. Gajahmungkur, Kota Semarang",
      kegiatan: "Persembahyangan hari raya, Purnama dan Tilem, Tawur Agung Kesanga, kesenian, yoga, dan kegiatan sosial",
      keterangan: "Pura terbesar dan terlengkap di Kota Semarang; destinasi wisata religi kota.",
      kataKunciPeta: "Pura Agung Giri Natha, Jalan Sumbing, Semarang", situs: "",
      foto: "assets/foto/pura-giri-natha.webp" },
    { id: "amertha-sari", nama: "Pura Amertha Sari",
      alamat: "Jl. Taman Udan Riris I No. 38 A, Kel. Tlogosari Kulon, Kec. Pedurungan, Kota Semarang",
      kegiatan: "Persembahyangan Purnama dan Tilem, hari raya, piodalan, latihan kidung, pesantian, tari, dan gamelan",
      keterangan: "Berada di kawasan Perumnas Tlogosari.",
      kataKunciPeta: "Pura Amertha Sari, Tlogosari, Semarang", situs: "https://puraamerthasari.com/",
      foto: "assets/foto/pura-amertha-sari.webp" },
    { id: "widya-saraswati", nama: "Pura Widya Saraswati",
      alamat: "Kompleks Akademi Kepolisian (Akpol), Kota Semarang",
      kegiatan: "",
      keterangan: "Berada di lingkungan Akademi Kepolisian Semarang.",
      kataKunciPeta: "Pura Widya Saraswati Akpol Semarang", situs: "",
      foto: "assets/foto/pura-widya-saraswati.webp" },
    { id: "satya-dharma", nama: "Pura Satya Dharma",
      alamat: "Dukuh Kongkong, Kel. Ngadirgo, Kec. Mijen, Kota Semarang",
      kegiatan: "Persembahyangan Purnama, bergiliran dengan Pura Buana Mandala",
      keterangan: "Bersebelahan dengan Pura Buana Mandala.",
      kataKunciPeta: "Pura Satya Dharma Ngadirgo Mijen Semarang", situs: "",
      foto: "assets/foto/pura-satya-dharma.webp" },
    { id: "buana-mandala", nama: "Pura Buana Mandala",
      alamat: "Kecamatan Mijen, Kota Semarang",
      kegiatan: "Persembahyangan Tilem, bergiliran dengan Pura Satya Dharma",
      keterangan: "Bersebelahan dengan Pura Satya Dharma.",
      kataKunciPeta: "Pura Buana Mandala Mijen Semarang", situs: "",
      foto: "assets/foto/pura-buana-mandala.webp" }
  ]
};

/* =====================================================================
   KALENDER HARI RAYA & KEGIATAN
   ---------------------------------------------------------------------
   Satu baris { ... } = satu agenda.
     tanggal    : "TAHUN-BULAN-TANGGAL", contoh "2027-03-08"
     judul      : nama agenda
     jenis      : "hari-raya" | "purnama" | "tilem" | "kegiatan"
     pura       : "semua" atau id pura dari daftar direktori
     waktu      : jam (boleh "")
     keterangan : catatan singkat (boleh "")
   Sumber: kalenderbali.org; Nyepi sesuai SKB hari libur nasional 2027.
   ===================================================================== */
const KALENDER = [
  { tanggal: "2026-10-31", judul: "Hari Raya Saraswati", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "Hari turunnya ilmu pengetahuan." },
  { tanggal: "2026-11-04", judul: "Hari Raya Pagerwesi", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2026-11-09", judul: "Tilem Kelima", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2026-11-24", judul: "Purnama Kenam", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2026-12-09", judul: "Tilem", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2026-12-23", judul: "Purnama", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-01-06", judul: "Hari Raya Siwaratri", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "Malam perenungan diri." },
  { tanggal: "2027-01-07", judul: "Tilem Kepitu", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-01-13", judul: "Hari Raya Galungan", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "Perayaan kemenangan dharma atas adharma." },
  { tanggal: "2027-01-22", judul: "Purnama Kewulu", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-01-23", judul: "Hari Raya Kuningan", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "Sepuluh hari setelah Galungan." },
  { tanggal: "2027-02-06", judul: "Tilem Kewulu", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-02-20", judul: "Purnama Kesanga", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-03-07", judul: "Tilem Kesanga", jenis: "tilem", pura: "semua", waktu: "", keterangan: "Sehari sebelum Nyepi. Umat Hindu Kota Semarang menyelenggarakan Tawur Agung Kesanga di Pura Agung Giri Natha pada hari ini." },
  { tanggal: "2027-03-08", judul: "Hari Suci Nyepi, Tahun Baru Saka 1949", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "Umat Hindu melaksanakan Catur Brata Penyepian." },
  { tanggal: "2027-03-22", judul: "Purnama Kedasa", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-04-06", judul: "Tilem Kedasa", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-04-20", judul: "Purnama Jiyestha", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-05-05", judul: "Tilem Jiyestha", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-05-20", judul: "Purnama Mala Jiyestha", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-06-04", judul: "Tilem Mala Jiyestha", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-06-19", judul: "Purnama Sadha", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-07-03", judul: "Tilem Sadha", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-07-18", judul: "Purnama Kasa", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-08-02", judul: "Tilem Kasa", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-08-11", judul: "Hari Raya Galungan", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "Perayaan kemenangan dharma atas adharma." },
  { tanggal: "2027-08-17", judul: "Purnama Karo", jenis: "purnama", pura: "semua", waktu: "", keterangan: "" },
  { tanggal: "2027-08-21", judul: "Hari Raya Kuningan", jenis: "hari-raya", pura: "semua", waktu: "", keterangan: "Sepuluh hari setelah Galungan." },
  { tanggal: "2027-08-31", judul: "Tilem Karo", jenis: "tilem", pura: "semua", waktu: "", keterangan: "" }
];
