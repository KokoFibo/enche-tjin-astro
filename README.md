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
   hello
