/* Penyimpanan demo: semua data tersimpan di localStorage browser ini.
   Situs publik dan dashboard admin memakai data yang sama, sehingga
   pendaftaran, pesanan, booking, dan komentar langsung muncul di admin.
   Pada versi produksi bagian ini diganti database dan API server. */
import { getLanguage } from "./i18n";
import { DEFAULT_ADS, DEFAULT_TAXONOMY, TIER_RANK, type Ad, type TierId } from "../data/platform";

const NS = "ifo:";
const VERSION = "v1";

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(NS + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem(NS + key, JSON.stringify(value));
  } catch {
    /* penyimpanan penuh atau diblokir: demo tetap jalan sebatas sesi ini */
  }
}

/* ---------- Util ---------- */
export const L = (id: string, en: string) => (getLanguage() === "en" ? en : id);
export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
export const rupiah = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");
export const uid = (p: string) => p + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
export const today = () => new Date().toISOString().slice(0, 10);
const daysAgo = (d: number) => new Date(Date.now() - d * 864e5).toISOString();
const daysAhead = (d: number) => new Date(Date.now() + d * 864e5).toISOString();
export function fmtDate(iso: string, withTime = false) {
  const d = new Date(iso);
  if (isNaN(+d)) return iso;
  return d.toLocaleDateString(getLanguage() === "en" ? "en-GB" : "id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}

/* ---------- Tipe ---------- */
export type Member = {
  id: string; name: string; email: string; tier: TierId;
  status: "active" | "expired" | "suspended";
  joined: string; expires: string | null; notify: boolean; method?: string;
};
export type Subscriber = { email: string; name?: string; source: string; tier: TierId; notify: boolean; date: string };
export type Order = {
  id: string; name: string; email: string;
  items: { id: string; title: string; price: number }[];
  total: number; method: string; status: "pending" | "paid" | "cancelled"; date: string;
};
export type Booking = {
  id: string; classId: string; classTitle: string; sessionId: string; sessionDate: string;
  name: string; email: string; phone: string; people: number; note: string;
  level?: string; experience?: string; camera?: string; lens?: string; interests?: string[]; goal?: string;
  status: "pending" | "confirmed" | "cancelled"; date: string;
};
export type Comment = {
  id: string; slug: string; articleTitle: string; name: string; text: string; date: string;
  status: "approved" | "spam" | "pending"; score: number; reasons: string[];
};
export type Campaign = { id: string; subject: string; audience: string; recipients: number; date: string };
export type ArticleMeta = {
  slug: string; title: string; category: string; author: string; tags: string[];
  access: TierId; status: "published" | "draft"; metaTitle: string; metaDesc: string;
  updated: string; source?: string;
};

/* ---------- Filter spam / judi online ---------- */
const GAMBLING = [
  "slot gacor", "slot online", "slot88", "situs slot", "judi online", "judi bola", "togel", "sbobet", "bandar",
  "maxwin", "rtp live", "zeus", "pragmatic", "casino", "poker online", "taruhan", "deposit", "bonus new member",
  "gacor", "jackpot", "jp paus", "scatter", "bet88",
];
const PROMO = ["daftar sekarang", "klik link", "klik disini", "klik di sini", "wa.me", "hubungi wa", "bonus", "promo gila", "cuan", "penghasilan tambahan"];

export function checkSpam(text: string): { spam: boolean; score: number; reasons: string[] } {
  const t = text.toLowerCase();
  const reasons: string[] = [];
  let score = 0;
  const g = GAMBLING.filter((k) => t.includes(k));
  if (g.length) { score += 60 + g.length * 10; reasons.push(L("Indikasi promosi judi online: ", "Possible online gambling promotion: ") + g.slice(0, 3).join(", ")); }
  const p = PROMO.filter((k) => t.includes(k));
  if (p.length) { score += 15 * p.length; reasons.push(L("Kalimat ajakan promosi: ", "Promotional phrasing: ") + p.slice(0, 3).join(", ")); }
  const links = (t.match(/https?:\/\/|www\.|\.(xyz|top|click|site|online|vip)\b/g) || []).length;
  if (links) { score += 25 * links; reasons.push(L("Mengandung tautan", "Contains links")); }
  if (/(.)\1{6,}/.test(t)) { score += 15; reasons.push(L("Karakter berulang berlebihan", "Excessive repeated characters")); }
  const letters = text.replace(/[^A-Za-z]/g, "");
  if (letters.length > 20 && letters.replace(/[^A-Z]/g, "").length / letters.length > 0.7) { score += 15; reasons.push(L("Huruf kapital berlebihan", "Excessive capital letters")); }
  return { spam: score >= 50, score: Math.min(score, 99), reasons };
}

/* ---------- Seed data contoh (agar dashboard admin tidak kosong) ---------- */
const SEED_MEMBERS: Member[] = [
  { id: "m1", name: "Rina Kusuma", email: "rina.kusuma@contoh.id", tier: "tier2", status: "active", joined: daysAgo(48), expires: daysAhead(12), notify: true, method: "qris" },
  { id: "m2", name: "Dimas Pratama", email: "dimas.p@contoh.id", tier: "tier3", status: "active", joined: daysAgo(31), expires: daysAhead(0), notify: true, method: "transfer" },
  { id: "m3", name: "Maya Lestari", email: "maya.l@contoh.id", tier: "tier1", status: "active", joined: daysAgo(20), expires: null, notify: true },
  { id: "m4", name: "Budi Hartono", email: "budi.h@contoh.id", tier: "tier2", status: "active", joined: daysAgo(14), expires: daysAhead(16), notify: false, method: "ewallet" },
  { id: "m5", name: "Sinta Wijaya", email: "sinta.w@contoh.id", tier: "tier1", status: "active", joined: daysAgo(9), expires: null, notify: false },
  { id: "m6", name: "Agus Salim", email: "agus.s@contoh.id", tier: "tier3", status: "active", joined: daysAgo(6), expires: daysAhead(24), notify: true, method: "qris" },
  { id: "m7", name: "Lina Anggraini", email: "lina.a@contoh.id", tier: "tier2", status: "expired", joined: daysAgo(75), expires: daysAgo(15), notify: true, method: "transfer" },
];
const SEED_SUBS: Subscriber[] = [
  ...SEED_MEMBERS.filter((m) => m.notify).map((m) => ({ email: m.email, name: m.name, source: "Membership", tier: m.tier, notify: true, date: m.joined })),
  { email: "fajar@contoh.id", source: "Beranda", tier: "tier1", notify: true, date: daysAgo(5) },
  { email: "wulan@contoh.id", source: "Jurnal", tier: "tier1", notify: true, date: daysAgo(3) },
  { email: "hendra@contoh.id", source: "Artikel", tier: "tier1", notify: true, date: daysAgo(1) },
];
const SEED_ORDERS: Order[] = [
  { id: "INV-1001", name: "Rina Kusuma", email: "rina.kusuma@contoh.id", items: [{ id: "ebook-cahaya", title: "Panduan Praktis Komposisi dan Cahaya Alami", price: 95000 }], total: 95000, method: "qris", status: "paid", date: daysAgo(12) },
  { id: "INV-1002", name: "Dimas Pratama", email: "dimas.p@contoh.id", items: [{ id: "raw-landscape", title: "Paket Latihan: 10 File RAW Lanskap Nusantara", price: 75000 }, { id: "raw-portrait", title: "Paket Latihan: 8 File RAW Potret dan Studio", price: 80000 }], total: 155000, method: "transfer", status: "paid", date: daysAgo(8) },
  { id: "INV-1003", name: "Budi Hartono", email: "budi.h@contoh.id", items: [{ id: "ebook-street", title: "Fotografi Jalanan Modern", price: 85000 }], total: 85000, method: "transfer", status: "pending", date: daysAgo(1) },
  { id: "INV-1004", name: "Yoga Aditya", email: "yoga.a@contoh.id", items: [{ id: "raw-portrait", title: "Paket Latihan: 8 File RAW Potret dan Studio", price: 80000 }], total: 80000, method: "ewallet", status: "cancelled", date: daysAgo(20) },
];
const SEED_BOOKINGS: Booking[] = [
  { id: "BK-2001", classId: "cls-kamera", classTitle: "Penguasaan Kamera dan Segitiga Eksposur", sessionId: "s1", sessionDate: "2027-01-24", name: "Fajar Nugroho", email: "fajar@contoh.id", phone: "0812 0000 1111", people: 2, note: "", level: "Pemula", experience: "Kurang dari 1 tahun", camera: "Sony A7 III", lens: "Kit 28-70mm", interests: ["Travel", "Potret"], goal: "Paham mode manual agar tidak selalu auto.", status: "confirmed", date: daysAgo(7) },
  { id: "BK-2002", classId: "cls-cahaya", classTitle: "Tata Cahaya Flash dan Potret Editorial", sessionId: "s1", sessionDate: "2027-02-01", name: "Wulan Sari", email: "wulan@contoh.id", phone: "0813 0000 2222", people: 1, note: "", level: "Menengah", experience: "1–3 tahun", camera: "Canon EOS R6", lens: "50mm f/1.8, 24-105mm", interests: ["Potret"], goal: "Belajar flash off-camera untuk potret.", status: "pending", date: daysAgo(2) },
  { id: "BK-2003", classId: "cls-portofolio", classTitle: "Mentoring 1-on-1: Kurasi Portofolio", sessionId: "s1", sessionDate: "2027-01-30", name: "Hendra Wijaya", email: "hendra@contoh.id", phone: "0857 0000 3333", people: 1, note: "", level: "Mahir", experience: "Lebih dari 3 tahun", camera: "Fujifilm X-T4", lens: "16mm, 35mm", interests: ["Lanskap", "Street"], goal: "Fokus portofolio arsitektur.", status: "pending", date: daysAgo(1) },
];
const SEED_COMMENTS: Comment[] = [
  { id: "c1", slug: "decisive-light", articleTitle: "Belajar menunggu cahaya yang tepat", name: "Rina Kusuma", text: "Tulisan yang menenangkan. Saya mulai mencoba satu lensa 35mm saja ke mana-mana.", date: daysAgo(4), status: "approved", score: 0, reasons: [] },
  { id: "c2", slug: "focal-lengths", articleTitle: "Memilih panjang focal untuk bercerita", name: "Dimas", text: "Perbandingan 35mm dan 50mm-nya jelas sekali. Terima kasih, Pak Enche.", date: daysAgo(3), status: "approved", score: 0, reasons: [] },
  { id: "c3", slug: "decisive-light", articleTitle: "Belajar menunggu cahaya yang tepat", name: "gacor88", text: "SLOT GACOR hari ini maxwin! Daftar sekarang bonus new member 100% https://gacor88.example.xyz", date: daysAgo(2), status: "spam", score: 99, reasons: ["Indikasi promosi judi online: slot gacor, maxwin, bonus new member", "Mengandung tautan"] },
  { id: "c4", slug: "negative-space", articleTitle: "Ruang kosong sebagai jangkar emosi", name: "togel_jitu", text: "Mau cuan tambahan? klik link ini, deposit murah, jackpot setiap hari wa.me/6200000000", date: daysAgo(1), status: "spam", score: 99, reasons: ["Indikasi promosi judi online: togel, deposit, jackpot", "Kalimat ajakan promosi: klik link, wa.me"] },
  { id: "c5", slug: "negative-space", articleTitle: "Ruang kosong sebagai jangkar emosi", name: "Anonim", text: "Bagus, kunjungi blog saya di www.fotoku.example.site ya", date: daysAgo(1), status: "pending", score: 40, reasons: ["Mengandung tautan"] },
];
const SEED_CAMPAIGNS: Campaign[] = [
  { id: "n1", subject: "Artikel baru: Belajar menunggu cahaya yang tepat", audience: "Semua yang opt-in", recipients: 8, date: daysAgo(9) },
  { id: "n2", subject: "Video baru untuk Tier 3: Olah RAW kontras tinggi", audience: "Tier 3", recipients: 2, date: daysAgo(4) },
];

export function ensureSeed() {
  if (load("seeded", "") === VERSION) return;
  const merge = <T,>(key: string, seed: T[]) => save(key, [...seed, ...load<T[]>(key, [])]);
  merge("members", SEED_MEMBERS);
  merge("subscribers", SEED_SUBS);
  merge("orders", SEED_ORDERS);
  merge("bookings", SEED_BOOKINGS);
  merge("comments", SEED_COMMENTS);
  merge("campaigns", SEED_CAMPAIGNS);
  save("seeded", VERSION);
}
export function resetDemo() {
  try {
    Object.keys(localStorage).filter((k) => k.startsWith(NS)).forEach((k) => localStorage.removeItem(k));
  } catch { /* abaikan */ }
}
ensureSeed();

/* ---------- Koleksi ---------- */
export const members = () => load<Member[]>("members", []);
export const subscribers = () => load<Subscriber[]>("subscribers", []);
export const orders = () => load<Order[]>("orders", []);
export const bookings = () => load<Booking[]>("bookings", []);
export const comments = () => load<Comment[]>("comments", []);
export const campaigns = () => load<Campaign[]>("campaigns", []);
export const ads = () => load<Ad[]>("ads", DEFAULT_ADS);
export const adSettings = () => load("adSettings", { interval: 6 });
export const taxonomy = () => load("taxonomy", DEFAULT_TAXONOMY);
export const articleMeta = () => load<Record<string, ArticleMeta>>("articleMeta", {});
export const classQuota = () => load<Record<string, number>>("classQuota", {});
export const extraSessions = () => load<Record<string, { id: string; date: string; time: string; seats: number }[]>>("extraSessions", {});

/* ---------- Sesi anggota ---------- */
export type Session = { id: string; name: string; email: string; tier: TierId };
export const getSession = () => load<Session | null>("session", null);
export function setSession(m: Member | null) {
  save("session", m ? { id: m.id, name: m.name, email: m.email, tier: m.tier } : null);
  document.dispatchEvent(new CustomEvent("sessionchange"));
}
/** Tier efektif: anggota kedaluwarsa atau ditangguhkan turun ke Tier 1. */
export function currentTier(): TierId | null {
  const s = getSession();
  if (!s) return null;
  const m = members().find((x) => x.id === s.id);
  if (!m) return s.tier;
  if (m.status !== "active") return "tier1";
  if (m.expires && new Date(m.expires) < new Date()) return "tier1";
  return m.tier;
}
export const canAccess = (needed: TierId) => {
  const t = currentTier();
  return needed === "tier1" || (t !== null && TIER_RANK[t] >= TIER_RANK[needed]);
};

export function addSubscriber(email: string, source: string, name?: string, tier: TierId = "tier1") {
  const list = subscribers();
  const i = list.findIndex((s) => s.email.toLowerCase() === email.toLowerCase());
  if (i >= 0) { list[i].notify = true; if (name) list[i].name = name; }
  else list.push({ email, name, source, tier, notify: true, date: new Date().toISOString() });
  save("subscribers", list);
}

export function seatsLeft(classId: string, sessionId: string, total: number) {
  const quota = classQuota()[`${classId}:${sessionId}`] ?? total;
  const taken = bookings().filter((b) => b.classId === classId && b.sessionId === sessionId && b.status !== "cancelled").reduce((n, b) => n + b.people, 0);
  return { quota, left: Math.max(quota - taken, 0) };
}

export function adStatus(a: Ad): "live" | "scheduled" | "ended" | "off" {
  if (!a.active) return "off";
  const t = today();
  if (t < a.start) return "scheduled";
  if (t > a.end) return "ended";
  return "live";
}
