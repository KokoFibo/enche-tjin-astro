export const MEMBERSHIP_TIERS = [
  {
    id: "tier1",
    name: "Tier 1 — Pembaca Newsletter",
    price: "Gratis",
    period: "Selamanya",
    badge: "GRATIS",
    description:
      "Cocok untuk pembaca reguler yang tidak ingin ketinggalan artikel fotografi terbaru.",
    features: [
      "Notifikasi email otomatis setiap ada artikel & ulasan baru",
      "Akses penuh ke seluruh artikel publik Infofotografi.com",
      "Ringkasan berita industri kamera bulanan",
      "Dapat berhenti berlangganan (unsubscribe) kapan saja",
    ],
    cta: "Daftar Gratis",
  },
  {
    id: "tier2",
    name: "Tier 2 — Member Eksklusif",
    price: "Rp 25.000",
    period: "/ bulan",
    badge: "POPULER",
    featured: true,
    description:
      "Akses mendalam ke tulisan teknis, bedah komposisi, dan galeri foto eksklusif.",
    features: [
      "Semua manfaat Tier 1 (Notifikasi postingan baru)",
      "Akses penuh ke seluruh artikel khusus member (tulisan & gambar)",
      "Studi kasus pencahayaan & pengaturan kamera di balik layar",
      "Diskon 10% untuk pembelian E-Book & file RAW di Toko Digital",
    ],
    cta: "Gabung Tier 2",
  },
  {
    id: "tier3",
    name: "Tier 3 — VIP Video & Mentorship",
    price: "Rp 100.000",
    period: "/ bulan",
    badge: "VIP VIDEO",
    description:
      "Pembelajaran visual lengkap melalui rekaman video khusus dan bedah karya.",
    features: [
      "Semua manfaat Tier 1 & Tier 2",
      "Akses penuh ke pustaka video tutorial & olah digital khusus",
      "Rekaman sesi bedah foto & tanya-jawab bulanan bersama Enche Tjin",
      "Prioritas kuota pendaftaran Kelas Fotografi Privat",
    ],
    cta: "Gabung Tier 3 VIP",
  },
];

export const DIGITAL_PRODUCTS = [
  {
    id: "ebook-komposisi",
    type: "E-Book",
    title: "Panduan Praktis Komposisi & Cahaya Alami",
    format: "PDF High-Res (148 Halaman)",
    price: "Rp 95.000",
    description:
      "Kupas tuntas teknik membaca arah cahaya, membangun lapisan visual, dan melatih kepekaan mata di lapangan.",
    fileSample: "Panduan_Komposisi_Infofotografi.pdf",
  },
  {
    id: "ebook-street",
    type: "E-Book",
    title: "Seni Fotografi Jalanan (Street Photography) Modern",
    format: "PDF High-Res (112 Halaman)",
    price: "Rp 85.000",
    description:
      "Strategi antisipasi momen, pengaturan zone focusing, dan etika memotret di ruang publik.",
    fileSample: "Seni_Street_Photography_ID.pdf",
  },
  {
    id: "raw-landscape-bali",
    type: "File RAW",
    title: "Paket Latihan Editing: 10 File RAW Landscape Nusantara",
    format: "ARW / NEF / DNG + Catatan EXIF",
    price: "Rp 75.000",
    description:
      "File mentah resolusi penuh untuk berlatih dynamic range recovery dan color grading di Lightroom / Capture One.",
    fileSample: "Paket_RAW_Landscape_Nusantara.zip",
  },
  {
    id: "raw-portrait-studio",
    type: "File RAW",
    title: "Paket Latihan Retouching: 8 File RAW Portrait & Studio",
    format: "ARW / CR3 + Panduan Pencahayaan",
    price: "Rp 80.000",
    description:
      "Latihan koreksi warna kulit (skin tone) alami dengan skema single-light dan natural window light.",
    fileSample: "Paket_RAW_Portrait_Studio.zip",
  },
];

export const PRIVATE_CLASSES = [
  {
    id: "cls-basic-mastery",
    title: "Kelas Privat: Penguasaan Kamera & Segitiga Eksposur",
    schedule: "Sabtu, 24 Januari 2027 • 09.00 – 13.00 WIB",
    location: "Studio Infofotografi, Jakarta Barat / Online Zoom",
    quotaTotal: 6,
    quotaLeft: 2,
    price: "Rp 750.000",
    level: "Pemula – Menengah",
    summary:
      "Sesi intensif memahami mode manual, metering, autofocus tracking, dan pengaturan custom button kamera Anda.",
  },
  {
    id: "cls-lighting-portrait",
    title: "Workshop Privat: Tata Cahaya Flash & Portrait Editorial",
    schedule: "Minggu, 1 Februari 2027 • 10.00 – 15.00 WIB",
    location: "Studio Infofotografi, Jakarta Barat",
    quotaTotal: 5,
    quotaLeft: 1,
    price: "Rp 1.250.000",
    level: "Menengah",
    summary:
      "Praktik langsung penggunaan speedlight, modifier softbox, dan pembentukan karakter cahaya untuk potret profesional.",
  },
  {
    id: "cls-travel-story",
    title: "Mentoring Privat 1-on-1: Kurasi Portofolio & Travel Story",
    schedule: "Jadwal Fleksibel (Perjanjian)",
    location: "Tatap Muka Jakarta / Sesi Daring",
    quotaTotal: 4,
    quotaLeft: 3,
    price: "Rp 950.000",
    level: "Semua Level",
    summary:
      "Bedah mendalam 20 karya pilihan Anda beserta rencana pengembangan proyek foto jangka panjang.",
  },
];

export const AD_BANNERS = [
  {
    id: "ad-sony",
    sponsor: "Sony Alpha Indonesia",
    tag: "SPONSOR UTAMA",
    headline: "Abadikan Setiap Detik dengan Presisi Autofokus Generasi Terbaru",
    subtext:
      "Jelajahi lini lensa G Master ringan untuk fotografer perjalanan dan dokumenter.",
    cta: "Lihat Katalog Lensa",
    link: "/advertise",
  },
  {
    id: "ad-fujifilm",
    sponsor: "Fujifilm X-Series ID",
    tag: "PARTNER BRAND",
    headline: "Simulasi Film Klasik dalam Genggaman Ringkas",
    subtext:
      "Uji coba langsung bodi kamera mirrorless terbaru di showroom resmi terdekat.",
    cta: "Jadwalkan Uji Coba",
    link: "/advertise",
  },
  {
    id: "ad-godox",
    sponsor: "Godox Lighting Nusantara",
    tag: "IKLAN PRODUK",
    headline: "Kendali Cahaya Studio Portabel untuk Pemotretan Outdoor",
    subtext:
      "Promo paket lampu TTL baterai berkapasitas tinggi khusus pembaca Infofotografi.",
    cta: "Cek Penawaran",
    link: "/advertise",
  },
];

export const SAMPLE_ARTICLES_EXTENDED = [
  {
    slug: "memahami-karakter-cahaya-golden-hour",
    title: "Memahami Karakter Cahaya Lembut di Jam Emas (Golden Hour)",
    category: "Teknik Fotografi",
    date: "12 Desember 2026",
    author: "Enche Tjin",
    accessTier: "tier1",
    accessLabel: "Gratis",
    readTime: "5 menit baca",
    excerpt:
      "Bagaimana sudut jatuh matahari rendah menciptakan dimensi alami, bayangan panjang, dan warna hangat tanpa perlu penyuntingan berlebihan.",
    content: [
      "Cahaya merupakan elemen paling fundamental dalam fotografi. Sebelum membahas spesifikasi sensor atau ketajaman lensa, kemampuan membaca kualitas cahaya akan menentukan keberhasilan sebuah bingkai foto.",
      "Pada satu jam setelah matahari terbit dan satu jam sebelum terbenam, posisi matahari yang rendah memaksa sinar melewati lapisan atmosfer yang lebih tebal. Hasilnya adalah cahaya yang jauh lebih lembut dengan transisi terang-gelap yang halus.",
      "Gunakan arah cahaya samping (side lighting) untuk menonjolkan tekstur subjek, atau cahaya belakang (backlighting) untuk menciptakan rim light alami di sekeliling siluet subjek Anda.",
    ],
  },
  {
    slug: "bedah-komposisi-lapisan-visual-jalanan",
    title: "Bedah Komposisi: Membangun Tiga Lapisan Visual pada Foto Jalanan",
    category: "Komposisi & Estetika",
    date: "10 Desember 2026",
    author: "Enche Tjin",
    accessTier: "tier2",
    accessLabel: "Member Rp 25rb/bln",
    readTime: "8 menit baca",
    excerpt:
      "Studi kasus penempatan elemen latar depan (foreground), subjek utama, dan latar belakang agar foto dua dimensi terasa memiliki kedalaman ruang.",
    content: [
      "Tantangan terbesar dalam fotografi adalah menerjemahkan dunia tiga dimensi ke dalam bidang datar dua dimensi. Teknik pelapisan (layering) memecahkan masalah ini secara efektif.",
      "[KONTEN EKSKLUSIF MEMBER TIER 2] Pada studi kasus pemotretan di kawasan kota tua ini, lensa 28mm digunakan pada bukaan f/8 agar jarak hiperfokal menjaga elemen latar depan sejauh 1,2 meter tetap terbaca jelas bersama subjek utama di jarak 3,5 meter.",
      "[KONTEN EKSKLUSIF MEMBER TIER 2] Perhatikan bagaimana garis arsitektur mengarahkan pandangan mata secara diagonal dari sudut kiri bawah menuju titik kontras tertinggi tempat subjek melangkah masuk ke berkas cahaya.",
    ],
  },
  {
    slug: "video-tutorial-color-grading-raw-landscape",
    title:
      "Video Bedah Olah Digital: Mengolah File RAW Kontras Tinggi Tanpa Halo",
    category: "Video Tutorial VIP",
    date: "08 Desember 2026",
    author: "Enche Tjin",
    accessTier: "tier3",
    accessLabel: "VIP Video Rp 100rb/bln",
    readTime: "18 menit video",
    videoDuration: "18:42",
    excerpt:
      "Panduan video langkah demi langkah menyeimbangkan langit terang dan bayangan pekat menggunakan masking lokal dan tone curve.",
    content: [
      "Memotret pemandangan saat kontras langit sangat tinggi sering kali memaksa fotografer memilih antara mempertahankan detail awan atau menyelamatkan detail bayangan di daratan.",
      "[KONTEN VIDEO KHUSUS TIER 3] Dalam video berdurasi 18 menit ini, kita membedah alur kerja non-destruktif mulai dari kalibrasi profil warna dasar, penggunaan Luminance Range Mask, hingga kontrol saturasi selektif pada area bayangan.",
      "[KONTEN VIDEO KHUSUS TIER 3] Anggota Tier 3 juga dapat mengunduh file RAW latihan yang digunakan dalam sesi video ini untuk dipraktikkan langsung di komputer masing-masing.",
    ],
  },
];
