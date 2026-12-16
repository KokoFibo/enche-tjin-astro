/* Data demo untuk fitur platform (membership, toko, kelas privat, iklan).
   Semua teks dua bahasa: { id, en }. Harga dalam rupiah (angka). */

export type Bi = { id: string; en: string };
export type TierId = "tier1" | "tier2" | "tier3";

export const TIER_RANK: Record<TierId, number> = { tier1: 1, tier2: 2, tier3: 3 };

export const TIERS: {
  id: TierId;
  num: string;
  name: Bi;
  price: number;
  priceLabel: Bi;
  period: Bi;
  lead: Bi;
  features: Bi[];
  cta: Bi;
}[] = [
  {
    id: "tier1",
    num: "01",
    name: { id: "Pembaca", en: "Reader" },
    price: 0,
    priceLabel: { id: "Gratis", en: "Free" },
    period: { id: "selamanya", en: "forever" },
    lead: {
      id: "Untuk pembaca yang ingin tahu setiap kali ada tulisan baru.",
      en: "For readers who want to know whenever a new piece is published.",
    },
    features: [
      { id: "Opsional: email setiap ada postingan baru", en: "Optional: an email for every new post" },
      { id: "Semua artikel gratis", en: "All free articles" },
      { id: "Berhenti kapan saja", en: "Unsubscribe anytime" },
    ],
    cta: { id: "Gabung gratis", en: "Join free" },
  },
  {
    id: "tier2",
    num: "02",
    name: { id: "Member", en: "Member" },
    price: 25000,
    priceLabel: { id: "Rp 25rb", en: "Rp 25k" },
    period: { id: "/ bulan", en: "/ month" },
    lead: {
      id: "Akses ke konten khusus berupa tulisan dan gambar.",
      en: "Access to exclusive written and photo content.",
    },
    features: [
      { id: "Semua manfaat Tier 1", en: "Everything in Tier 1" },
      { id: "Tulisan khusus: studi kasus dan bedah foto", en: "Exclusive writing: case studies and photo breakdowns" },
      { id: "Gambar khusus: galeri beranotasi", en: "Exclusive images: annotated galleries" },
    ],
    cta: { id: "Gabung Tier 2", en: "Join Tier 2" },
  },
  {
    id: "tier3",
    num: "03",
    name: { id: "Member Video", en: "Video Member" },
    price: 100000,
    priceLabel: { id: "Rp 100rb", en: "Rp 100k" },
    period: { id: "/ bulan", en: "/ month" },
    lead: {
      id: "Akses ke konten video khusus.",
      en: "Access to exclusive video content.",
    },
    features: [
      { id: "Semua manfaat Tier 1 dan Tier 2", en: "Everything in Tier 1 and Tier 2" },
      { id: "Video khusus: tutorial dan bedah olah digital", en: "Exclusive videos: tutorials and editing breakdowns" },
      { id: "Video baru ditambahkan berkala", en: "New videos added regularly" },
    ],
    cta: { id: "Gabung Tier 3", en: "Join Tier 3" },
  },
];

export const ACCESS_LABEL: Record<TierId, Bi> = {
  tier1: { id: "Gratis", en: "Free" },
  tier2: { id: "Tier 2", en: "Tier 2" },
  tier3: { id: "Tier 3 · Video", en: "Tier 3 · Video" },
};

/* ---------- Toko digital ---------- */
export const PRODUCTS = [
  {
    id: "ebook-cahaya",
    type: "ebook" as const,
    cover: "cover-sand",
    coverTitle: "CAHAYA<br />ALAMI",
    title: { id: "Panduan Praktis Komposisi dan Cahaya Alami", en: "A Practical Guide to Composition and Natural Light" },
    format: { id: "PDF · 148 halaman", en: "PDF · 148 pages" },
    desc: {
      id: "Membaca arah cahaya, menyusun lapisan visual, dan melatih mata di lapangan.",
      en: "Reading the direction of light, building visual layers, and training the eye in the field.",
    },
    price: 95000,
    file: "Panduan-Komposisi-Cahaya-Alami",
  },
  {
    id: "ebook-street",
    type: "ebook" as const,
    cover: "cover-charcoal",
    coverTitle: "STREET<br />PHOTO",
    title: { id: "Fotografi Jalanan Modern", en: "Modern Street Photography" },
    format: { id: "PDF · 112 halaman", en: "PDF · 112 pages" },
    desc: {
      id: "Mengantisipasi momen, zone focusing, dan etika memotret di ruang publik.",
      en: "Anticipating moments, zone focusing, and the ethics of shooting in public space.",
    },
    price: 85000,
    file: "Fotografi-Jalanan-Modern",
  },
  {
    id: "raw-landscape",
    type: "raw" as const,
    cover: "cover-olive",
    coverTitle: "RAW<br />LANSKAP",
    title: { id: "Paket Latihan: 10 File RAW Lanskap Nusantara", en: "Practice Pack: 10 Nusantara Landscape RAW Files" },
    format: { id: "ARW / NEF / DNG · 1,2 GB", en: "ARW / NEF / DNG · 1.2 GB" },
    desc: {
      id: "File mentah beresolusi penuh untuk berlatih memulihkan dynamic range dan color grading.",
      en: "Full-resolution raw files for practising dynamic range recovery and color grading.",
    },
    price: 75000,
    file: "Paket-RAW-Lanskap-Nusantara",
  },
  {
    id: "raw-portrait",
    type: "raw" as const,
    cover: "cover-rust",
    coverTitle: "RAW<br />POTRET",
    title: { id: "Paket Latihan: 8 File RAW Potret dan Studio", en: "Practice Pack: 8 Portrait and Studio RAW Files" },
    format: { id: "ARW / CR3 · 0,9 GB", en: "ARW / CR3 · 0.9 GB" },
    desc: {
      id: "Latihan koreksi warna kulit dengan satu lampu dan cahaya jendela.",
      en: "Skin-tone correction practice with a single light and window light.",
    },
    price: 80000,
    file: "Paket-RAW-Potret-Studio",
  },
];

export const PAYMENT_METHODS: { id: string; label: Bi }[] = [
  { id: "transfer", label: { id: "Transfer bank", en: "Bank transfer" } },
  { id: "qris", label: { id: "QRIS", en: "QRIS" } },
  { id: "ewallet", label: { id: "E-wallet", en: "E-wallet" } },
];

/* ---------- Kelas privat ---------- */
export const CLASSES = [
  {
    id: "cls-kamera",
    title: { id: "Penguasaan Kamera dan Segitiga Eksposur", en: "Camera Mastery and the Exposure Triangle" },
    level: { id: "Pemula – menengah", en: "Beginner – intermediate" },
    place: { id: "Jakarta Barat atau Zoom", en: "West Jakarta or Zoom" },
    duration: { id: "4 jam", en: "4 hours" },
    price: 750000,
    desc: {
      id: "Mode manual, metering, autofocus tracking, dan mengatur tombol kustom pada kamera Anda sendiri.",
      en: "Manual mode, metering, autofocus tracking, and setting up custom buttons on your own camera.",
    },
    sessions: [
      { id: "s1", date: "2027-01-24", time: "09.00", seats: 6 },
      { id: "s2", date: "2027-02-14", time: "09.00", seats: 6 },
    ],
  },
  {
    id: "cls-cahaya",
    title: { id: "Tata Cahaya Flash dan Potret Editorial", en: "Flash Lighting and Editorial Portraits" },
    level: { id: "Menengah", en: "Intermediate" },
    place: { id: "Jakarta Barat", en: "West Jakarta" },
    duration: { id: "5 jam", en: "5 hours" },
    price: 1250000,
    desc: {
      id: "Praktik langsung speedlight, softbox, dan membentuk karakter cahaya untuk potret profesional.",
      en: "Hands-on practice with speedlights, softboxes, and shaping light for professional portraits.",
    },
    sessions: [
      { id: "s1", date: "2027-02-01", time: "10.00", seats: 5 },
      { id: "s2", date: "2027-02-28", time: "10.00", seats: 5 },
    ],
  },
  {
    id: "cls-portofolio",
    title: { id: "Mentoring 1-on-1: Kurasi Portofolio", en: "1-on-1 Mentoring: Portfolio Curation" },
    level: { id: "Semua level", en: "All levels" },
    place: { id: "Tatap muka Jakarta atau daring", en: "In person in Jakarta or online" },
    duration: { id: "2 jam", en: "2 hours" },
    price: 950000,
    desc: {
      id: "Membedah 20 karya pilihan Anda dan menyusun rencana proyek foto jangka panjang.",
      en: "Reviewing 20 of your chosen images and planning a long-term photo project.",
    },
    sessions: [
      { id: "s1", date: "2027-01-30", time: "13.00", seats: 2 },
      { id: "s2", date: "2027-02-20", time: "13.00", seats: 2 },
      { id: "s3", date: "2027-03-06", time: "13.00", seats: 2 },
    ],
  },
];

/* ---------- Iklan ---------- */
export const AD_POSITIONS: { id: string; label: string }[] = [
  { id: "home", label: "Beranda" },
  { id: "journal", label: "Daftar Jurnal" },
  { id: "article", label: "Halaman Artikel" },
];

export type Ad = {
  id: string;
  sponsor: string;
  headline: Bi;
  text: Bi;
  cta: Bi;
  link: string;
  position: string;
  start: string; // YYYY-MM-DD
  end: string;
  active: boolean;
  tone: "gold" | "olive" | "rust";
};

export const DEFAULT_ADS: Ad[] = [
  {
    id: "ad-aperta",
    sponsor: "Aperta Lens Co.",
    headline: { id: "Lensa fix ringan untuk fotografer jalanan", en: "Lightweight prime lenses for street photographers" },
    text: { id: "Contoh iklan. Ganti dengan materi brand pengiklan.", en: "Sample ad. Replace with the advertiser's creative." },
    cta: { id: "Lihat koleksi", en: "See the range" },
    link: "/contact",
    position: "home",
    start: "2026-12-01",
    end: "2027-03-31",
    active: true,
    tone: "gold",
  },
  {
    id: "ad-kilau",
    sponsor: "Kilau Studio Lighting",
    headline: { id: "Lampu studio portabel untuk pemotretan di luar ruang", en: "Portable studio lights for outdoor shoots" },
    text: { id: "Contoh iklan. Promo khusus pembaca Infofotografi.", en: "Sample ad. Special offer for Infofotografi readers." },
    cta: { id: "Cek penawaran", en: "View offer" },
    link: "/contact",
    position: "home",
    start: "2026-12-10",
    end: "2027-02-28",
    active: true,
    tone: "olive",
  },
  {
    id: "ad-ferrum",
    sponsor: "Ferrum Camera Bags",
    headline: { id: "Tas kamera tahan cuaca untuk perjalanan jauh", en: "Weatherproof camera bags for long journeys" },
    text: { id: "Contoh iklan. Muat dua bodi dan tiga lensa.", en: "Sample ad. Fits two bodies and three lenses." },
    cta: { id: "Pelajari", en: "Learn more" },
    link: "/contact",
    position: "journal",
    start: "2026-12-01",
    end: "2027-01-31",
    active: true,
    tone: "rust",
  },
  {
    id: "ad-aperta-2",
    sponsor: "Aperta Lens Co.",
    headline: { id: "Uji coba lensa gratis selama tiga hari", en: "Try a lens free for three days" },
    text: { id: "Contoh iklan di halaman artikel.", en: "Sample ad on article pages." },
    cta: { id: "Jadwalkan", en: "Book a trial" },
    link: "/contact",
    position: "article",
    start: "2026-12-01",
    end: "2027-03-31",
    active: true,
    tone: "gold",
  },
  {
    id: "ad-kilau-2",
    sponsor: "Kilau Studio Lighting",
    headline: { id: "Paket speedlight untuk belajar cahaya buatan", en: "Speedlight kit for learning artificial light" },
    text: { id: "Contoh iklan di halaman artikel.", en: "Sample ad on article pages." },
    cta: { id: "Lihat paket", en: "See the kit" },
    link: "/contact",
    position: "article",
    start: "2026-12-01",
    end: "2027-03-31",
    active: true,
    tone: "olive",
  },
  {
    id: "ad-lama",
    sponsor: "Nusa Strap",
    headline: { id: "Strap kamera kulit buatan tangan", en: "Handmade leather camera straps" },
    text: { id: "Contoh iklan yang periodenya sudah berakhir.", en: "Sample ad whose period has ended." },
    cta: { id: "Lihat", en: "View" },
    link: "/contact",
    position: "journal",
    start: "2026-10-01",
    end: "2026-11-30",
    active: true,
    tone: "gold",
  },
];

/* ---------- CMS: taksonomi awal ---------- */
export const DEFAULT_TAXONOMY = {
  categories: ["Filosofi", "Kamera & Lensa", "Komposisi", "Khusus Member", "Video"],
  tags: ["cahaya", "street", "lensa", "komposisi", "potret", "olah digital", "RAW", "golden hour"],
  authors: ["Enche Tjin", "Tim Redaksi Infofotografi"],
};
