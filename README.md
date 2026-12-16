# Enche Tjin — The Art of Seeing (Astro, multi-page)

Versi multi-halaman dari situs satu halaman sebelumnya, dibangun dengan [Astro](https://astro.build).

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil statis di ./dist
npm run preview
```

## Deploy ke Cloudflare (Workers Builds / Pages)

`wrangler.jsonc` sudah disertakan dan mengarah ke `./dist`. Pengaturan build:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Jika memakai Cloudflare Pages klasik: build command `npm run build`, output directory `dist`.

## Halaman

| Rute              | Isi                                                                                                |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| `/`               | Beranda: hero, ringkasan tentang, 4 karya pilihan, manifesto, program, buku, jurnal, ajakan kontak |
| `/about`          | Biodata singkat, fakta, klien, manifesto                                                           |
| `/portfolio`      | Galeri lengkap dengan filter kategori + lightbox (navigasi keyboard)                               |
| `/education`      | Empat program + FAQ                                                                                |
| `/books`          | Carousel tujuh buku                                                                                |
| `/journal`        | Daftar catatan dengan filter + pencarian                                                           |
| `/journal/[slug]` | Halaman artikel tersendiri (menggantikan dialog lama), dengan navigasi sebelumnya/berikutnya       |
| `/contact`        | Kontak + form yang membuka aplikasi email                                                          |
| `/membership`     | Mailing list dan keanggotaan Tier 1 (gratis), Tier 2 (Rp 25rb/bln), Tier 3 (Rp 100rb/bln); daftar, masuk, akun |
| `/store`          | Toko digital: e-book dan file RAW, keranjang, checkout, status pembayaran, unduhan                  |
| `/classes`        | Kelas privat: jadwal, kuota, booking                                                               |
| `/admin`          | Dashboard admin (demo): artikel/CMS, AI Assistant, anggota, pesanan, kelas, iklan, newsletter, komentar |
| `/404`            | Halaman tidak ditemukan                                                                            |

## Struktur

```
src/
  layouts/Layout.astro      kerangka halaman (head, header, footer, SEO per halaman)
  components/               Header, Footer, Hero, About, Portfolio, Services, Faq,
                            Books, Journal, Manifesto, ContactSection, CtaBand
  pages/                    satu file = satu rute
  data/
    site.ts                 data karya, buku, program, FAQ, kartu jurnal, menu
    articles.json           isi artikel (ID + EN)
    translations.json       kamus teks ID / EN
  scripts/                  main.ts (animasi, menu, kursor), i18n.ts (bahasa), env.ts
  styles/global.css         gaya asli + tambahan multi-halaman (di bagian bawah)
public/assets/              foto Enche Tjin
```

## Catatan

- **Bahasa ID/EN** tetap bekerja di semua halaman dan pilihan tersimpan di `localStorage`.
  Teks ditandai `data-i18n="kunci"`; tambah/ubah teks di `src/data/translations.json`.
- **Menambah artikel:** tambahkan objek di `src/data/articles.json` dan satu kartu di
  `journalCards` (`src/data/site.ts`) dengan `slug` yang sama dengan `id` artikel.
- **GSAP & Lenis** kini dipasang lewat npm (bukan CDN), jadi ikut ter-bundle dan versinya terkunci.
- **Preloader** hanya tampil di beranda dan hanya sekali per sesi.
- Ganti `site` di `astro.config.mjs` dengan domain produksi (dipakai untuk URL canonical).

## Sebelum publikasi (dari README asli)

1. Ganti seluruh gambar Unsplash dengan karya asli yang berhak dipublikasikan.
2. Pastikan `public/assets/enche-original.jpg` adalah foto resmi yang disetujui.
3. Verifikasi biodata, klaim pengalaman, nama klien, tujuh judul buku, dan sampul buku.
4. Ganti tiga esai contoh dengan tulisan asli dan tautan sumber.
5. Verifikasi alamat email, tautan sosial, dan tautan Infofotografi.
6. Untuk kontak produksi, gunakan layanan form tepercaya atau email domain resmi.


## Fitur platform (sesuai quotation QTN/INFO/001/XII/2026)

Semua fitur memakai desain asli (token warna, huruf, dan pola komponen di `global.css`); gaya tambahannya ada di `src/styles/platform.css`.

| Fitur quotation | Di mana |
| --- | --- |
| Website dan CMS | `/journal`, `/admin` tab Artikel (kategori, tag, penulis, SEO dasar, status draft/terbit) |
| AI Content Assistant | `/admin` tab AI Assistant (tautan YouTube menjadi draft artikel; **simulasi**) |
| Membership dan konten premium | `/membership`; artikel terkunci per tier di `/journal/[slug]` |
| Digital Product Store | `/store`, `/admin` tab Pesanan |
| Private Class Booking | `/classes`, `/admin` tab Kelas |
| Advertisement Management | slot `AdBanner` (beranda, jurnal, artikel), `/admin` tab Iklan |
| Newsletter dan Comment Moderation | `NewsletterBand`, `Comments`, `/admin` tab Newsletter dan Komentar |

Tier: **Tier 1** gratis (opt-in email setiap ada postingan baru), **Tier 2** Rp 25.000/bulan (tulisan dan gambar khusus), **Tier 3** Rp 100.000/bulan (video khusus; sudah termasuk Tier 2).

### Mode demo

Situs ini statis, jadi fitur-fitur di atas berjalan sebagai **demo di browser**: data disimpan di `localStorage` (`src/scripts/demo.ts`) dan dipakai bersama oleh situs publik dan `/admin`. Daftar member, pesan produk, booking kelas, atau tulis komentar di situs, lalu lihat hasilnya di dashboard. Tombol "Kembalikan data contoh" ada di tab Ringkasan.

Yang masih simulasi dan perlu backend saat produksi: login dan pembayaran, penguncian konten (saat ini hanya disembunyikan di browser), pengiriman email newsletter, pemanggilan AI dan API key, unduhan berkas asli, serta database. Daftar produk, kelas, dan iklan contoh ada di `src/data/platform.ts`; ganti dengan data asli.

### Catatan tampilan

- Ukuran font terkecil di situs adalah 11px (sebelumnya 5–10px). Di layar ≤ 1320px menu atas berubah menjadi menu hamburger agar 7 item menu tetap muat; tagline logo disembunyikan di layar ≤ 560px.
- Form booking kelas menanyakan level fotografi, pengalaman, kamera dan lensa, jenis foto yang diminati, dan tujuan belajar. Jawabannya tampil di `/admin` tab Kelas.
