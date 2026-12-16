export const EMAIL = "enche.zein@gmail.com";

export const nav = [
  { href: "/about", key: "navAbout", label: "Tentang", num: "01" },
  { href: "/portfolio", key: "navPortfolio", label: "Portofolio", num: "02" },
  { href: "/education", key: "navEducation", label: "Edukasi", num: "03" },
  { href: "/books", key: "navBooks", label: "Buku", num: "04" },
  { href: "/journal", key: "navJournal", label: "Jurnal", num: "05" },
  { href: "/store", key: "navStore", label: "Toko", num: "06" },
  { href: "/membership", key: "navMembership", label: "Membership", num: "07" },
  { href: "/contact", key: "navContact", label: "Kontak", num: "08" },
];

export const filters = [
  { value: "all", key: "filterAll", label: "Semua" },
  { value: "portrait", key: "filterPortrait", label: "Potret" },
  { value: "landscape", key: "filterLandscape", label: "Lanskap" },
  { value: "street", key: "filterStreet", label: "Jalanan" },
  { value: "architecture", key: "filterArchitecture", label: "Arsitektur" },
  { value: "creative", key: "filterCreative", label: "Kreatif" },
];

const u = (id: string, w: number, q = 84) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const works = [
  { cat: "landscape", catKey: "filterLandscape", catLabel: "Lanskap", cls: "work-wide", title: "Quiet Horizons", caption: "Quiet Horizons — Mountain lake at dusk", alt: "Danau dan pegunungan berkabut saat senja", thumb: u("1470770841072-f978cf4d019e", 1500), full: u("1470770841072-f978cf4d019e", 1900, 90) },
  { cat: "portrait", catKey: "filterPortrait", catLabel: "Potret", cls: "work-tall", title: "Human Presence", caption: "Human Presence — Editorial portrait study", alt: "Potret editorial seorang pria", thumb: u("1506794778202-cad84cf45f1d", 1000), full: u("1506794778202-cad84cf45f1d", 1500, 90) },
  { cat: "architecture", catKey: "filterArchitecture", catLabel: "Arsitektur", cls: "", title: "Geometry of Light", caption: "Geometry of Light — Architectural shadows", alt: "Geometri arsitektur dan cahaya", thumb: u("1519608487953-e999c86e7455", 1200), full: u("1519608487953-e999c86e7455", 1700, 90) },
  { cat: "street", catKey: "filterStreet", catLabel: "Jalanan", cls: "", title: "Between Moments", caption: "Between Moments — City street at night", alt: "Jalan kota pada malam hari", thumb: u("1519501025264-65ba15a82390", 1200), full: u("1519501025264-65ba15a82390", 1700, 90) },
  { cat: "creative", catKey: "filterCreative", catLabel: "Kreatif", cls: "work-wide", title: "After Dark", caption: "After Dark — Stage light and movement", alt: "Cahaya panggung dan gerakan orang", thumb: u("1492684223066-81342ee5ff30", 1400), full: u("1492684223066-81342ee5ff30", 1700, 90) },
  { cat: "street", catKey: "filterStreet", catLabel: "Jalanan", cls: "work-square", title: "A Quiet Direction", caption: "A Quiet Direction — Travel and observation", alt: "Lanskap pegunungan yang tenang", thumb: u("1500530855697-b586d89ba3ee", 1100), full: u("1500530855697-b586d89ba3ee", 1600, 90) },
];

export const services = [
  { num: "01", icon: "◉", titleKey: "workshopTitle", title: "Workshop Fotografi", descKey: "workshopDesc", desc: "Kelas terstruktur untuk memahami cahaya, komposisi, kamera, dan proses kreatif.", ctaKey: "askSchedule", cta: "Tanyakan jadwal" },
  { num: "02", icon: "◐", titleKey: "coachingTitle", title: "Private Coaching", descKey: "coachingDesc", desc: "Pendampingan satu-lawan-satu sesuai tingkat pengalaman, minat, dan tujuan belajar.", ctaKey: "askCoaching", cta: "Diskusikan kebutuhan" },
  { num: "03", icon: "⌖", titleKey: "tourTitle", title: "Tur Fotografi", descKey: "tourDesc", desc: "Belajar langsung di lapangan, membaca situasi, dan membuat foto dengan tujuan.", ctaKey: "askTour", cta: "Lihat kemungkinan trip" },
  { num: "04", icon: "▦", titleKey: "corporateTitle", title: "Corporate Training", descKey: "corporateDesc", desc: "Program visual storytelling dan fotografi yang dirancang untuk tim dan organisasi.", ctaKey: "discussCorporate", cta: "Diskusikan program" },
];

export const faqs = [
  { qKey: "faqOneQ", aKey: "faqOneA", q: "Apakah saya harus memiliki merek kamera tertentu?", a: "Tidak. DSLR, mirrorless, rangefinder, maupun kamera saku dapat digunakan. Prinsip cahaya dan cara melihat berlaku untuk semua peralatan.", open: true },
  { qKey: "faqTwoQ", aKey: "faqTwoA", q: "Bagaimana cara mengetahui jadwal kelas?", a: "Kirim pertanyaan melalui halaman kontak. Jadwal workshop, private coaching, dan tur fotografi dikonfirmasi langsung melalui email." },
  { qKey: "faqThreeQ", aKey: "faqThreeA", q: "Apakah cocok untuk pemula?", a: "Ya. Materi dapat disesuaikan dengan pengalaman, peralatan, dan ritme belajar masing-masing peserta." },
];

export const books = [
  { cover: "cover-sand", html: "KAMERA<br />DSLR<br />ITU MUDAH!", sub: "PANDUAN FOTOGRAFI", name: "Kamera DSLR itu Mudah!", key: "bookCamera", label: "Dasar kamera" },
  { cover: "cover-charcoal", html: "LIGHTING<br />ITU<br />MUDAH!", sub: "MEMAHAMI CAHAYA", name: "Lighting itu Mudah!", key: "bookLighting", label: "Teknik cahaya" },
  { cover: "cover-ivory", html: "FOTOGRAFI<br />ITU<br />MUDAH!", sub: "DASAR & KREATIVITAS", name: "Fotografi itu Mudah!", key: "bookFoundations", label: "Fondasi" },
  { cover: "cover-olive", html: "PANDUAN<br />MEMILIH<br />KAMERA & LENSA", sub: "PERALATAN", name: "Panduan Memilih Kamera dan Lensa", key: "bookGear", label: "Perlengkapan" },
  { cover: "cover-rust", html: "KAMUS<br />FOTOGRAFI", sub: "ISTILAH & PENGETAHUAN", name: "Kamus Fotografi", key: "bookReference", label: "Referensi" },
  { cover: "cover-blue", html: "SMART GUIDE<br />FOR CAMERA<br />& LENSES", sub: "PHOTOGRAPHY GUIDE", name: "Smart Guide for Camera and Lenses", key: "bookEnglish", label: "Edisi Inggris" },
  { cover: "cover-cream", html: "BELAJAR<br />EDITING<br />LIGHTROOM", sub: "OLAH DIGITAL", name: "Belajar Editing & Manajemen Foto", key: "bookEditing", label: "Pascaproduksi" },
];

export type JournalCard = { slug: string; cat: string; catKey: string; catLabel: string; minutes: number; titleKey: string; title: string; exKey: string; excerpt: string; img: string; alt: string; aria: string; featured?: boolean; access?: "tier1" | "tier2" | "tier3"; video?: boolean };

// Kartu jurnal (judul/ringkasan memakai kamus i18n). `slug` harus sama dengan id di articles.json.
export const journalCards: JournalCard[] = [
  { slug: "decisive-light", cat: "philosophy", catKey: "journalPhilosophy", catLabel: "Filosofi", minutes: 5, titleKey: "articleOneTitle", title: "Belajar menunggu cahaya yang tepat", exKey: "articleOneExcerpt", excerpt: "Mengapa melambat dengan satu lensa fix dapat mempertajam kemampuan mengamati dibanding membawa tas penuh peralatan.", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=84", alt: "Pemandangan pegunungan yang tenang", aria: "Learning to Wait for the Decisive Light", featured: true },
  { slug: "focal-lengths", cat: "gear", catKey: "journalGear", catLabel: "Kamera & Lensa", minutes: 4, titleKey: "articleTwoTitle", title: "Memilih panjang focal untuk bercerita", exKey: "articleTwoExcerpt", excerpt: "Bagaimana perspektif 35mm dan 50mm membentuk kedekatan ruang dalam fotografi dokumenter.", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=84", alt: "Kamera dan lensa fotografi", aria: "Choosing Focal Lengths" },
  { slug: "negative-space", cat: "composition", catKey: "journalComposition", catLabel: "Komposisi", minutes: 6, titleKey: "articleThreeTitle", title: "Ruang kosong sebagai jangkar emosi", exKey: "articleThreeExcerpt", excerpt: "Menggunakan bayangan dan garis arsitektur untuk menuntun perhatian menuju subjek.", img: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=84", alt: "Garis dan bayangan arsitektur", aria: "Negative Space" },
  { slug: "bedah-komposisi-tiga-lapisan", cat: "members", catKey: "journalMembers", catLabel: "Khusus member", minutes: 8, titleKey: "articleFourTitle", title: "Bedah komposisi: tiga lapisan visual pada foto jalanan", exKey: "articleFourExcerpt", excerpt: "Studi kasus penempatan latar depan, subjek, dan latar belakang agar foto datar terasa punya kedalaman.", img: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=84", alt: "Jalan kota pada malam hari", aria: "Composition breakdown", access: "tier2" },
  { slug: "studi-kasus-cahaya-jendela", cat: "members", catKey: "journalMembers", catLabel: "Khusus member", minutes: 6, titleKey: "articleFiveTitle", title: "Studi kasus: cahaya jendela untuk potret natural", exKey: "articleFiveExcerpt", excerpt: "Satu jendela, satu reflektor, dan tiga posisi subjek yang menghasilkan karakter potret berbeda.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1000&q=84", alt: "Potret seorang pria", aria: "Window light case study", access: "tier2" },
  { slug: "video-olah-raw-kontras-tinggi", cat: "video", catKey: "journalVideo", catLabel: "Video", minutes: 18, titleKey: "articleSixTitle", title: "Video: mengolah RAW kontras tinggi tanpa halo", exKey: "articleSixExcerpt", excerpt: "Menyeimbangkan langit terang dan bayangan pekat dengan masking lokal dan tone curve.", img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=84", alt: "Danau dan pegunungan berkabut", aria: "RAW editing video", access: "tier3", video: true },
  { slug: "video-zone-focusing-jalanan", cat: "video", catKey: "journalVideo", catLabel: "Video", minutes: 14, titleKey: "articleSevenTitle", title: "Video: zone focusing untuk foto jalanan", exKey: "articleSevenExcerpt", excerpt: "Mengatur jarak fokus di muka agar momen cepat tidak terlewat.", img: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=84", alt: "Garis dan bayangan arsitektur", aria: "Zone focusing video", access: "tier3", video: true },
];

export const journalFilters = [
  { value: "all", key: "filterAll", label: "Semua" },
  { value: "philosophy", key: "journalPhilosophy", label: "Filosofi" },
  { value: "gear", key: "journalGear", label: "Kamera & Lensa" },
  { value: "composition", key: "journalComposition", label: "Komposisi" },
  { value: "members", key: "journalMembers", label: "Khusus member" },
  { value: "video", key: "journalVideo", label: "Video" },
];

export const page = {
  home: { titleId: "Infofotografi — The Art of Seeing", titleEn: "Infofotografi — The Art of Seeing" },
};
