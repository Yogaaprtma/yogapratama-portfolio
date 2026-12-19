# Panduan Teknis

Melengkapi PRD.md, DESIGN.md, CONTENT.md. Jika bertentangan, ikuti urutan di AGENTS.md.

## Struktur folder
```
app/
  layout.tsx, page.tsx, not-found.tsx, sitemap.ts, robots.ts, opengraph-image.tsx
  projects/page.tsx, projects/[slug]/page.tsx
  certificates/page.tsx, about/page.tsx
  contact/page.tsx, contact/actions.ts
components/   ui/ (Button, Container, Section), layout/, home/, projects/, certificates/, contact/
content/      profile.ts, projects.ts, certificates.ts, timeline.ts, types.ts
lib/          site.ts (URL, nama, meta default), validation.ts (skema Zod), rate-limit.ts
public/       yoga.png, cv.pdf, projects/<slug>/, certificates/
```

## Tipe data (content/types.ts)
```ts
type Project = {
  slug: string;            // kebab-case dari judul, unik
  title: string;
  summary: string;
  stack: string[];
  category: "Laravel" | "React" | "Native PHP"; // untuk filter
  repo?: string;           // URL penuh; kosong = tombol disembunyikan
  featured: boolean;
  role?: string;           // TODO Yoga
  problem?: string;        // TODO Yoga
  features?: string[];
  images?: { src: string; alt: string }[];
};
type Certificate = { title: string; issuer: string; year: number; image: string; verifyUrl?: string };
type TimelineItem = { type: "education" | "experience"; title: string; org: string; period: string; description?: string };
```
Aturan filter: "Laravel" = stack mengandung Laravel; "React" = stack mengandung React; "Native PHP" = stack mengandung "PHP (native)". Proyek Online Store masuk Laravel dan React.
Urutan proyek: unggulan dulu, lalu urutan di CONTENT.md. "Proyek berikutnya" = item berikutnya dalam urutan itu (melingkar).

## Keputusan teknis
- **Tema**: atribut `data-theme` pada `<html>`; skrip inline kecil di `<head>` membaca localStorage/sistem sebelum render agar tidak berkedip. Tambahkan `suppressHydrationWarning` pada `<html>`.
- **Token warna**: didefinisikan di `globals.css` sebagai CSS variable, dipetakan ke Tailwind (`bg-bg`, `text-text`, `text-muted`, `text-accent`, `border-line`).
- **Filter proyek**: dibaca dari `searchParams` (`?stack=laravel`), nilai tidak valid jatuh ke All. Bagian daftar dirender client hanya untuk animasi layout.
- **Preview hover proyek**: komponen client, aktif hanya pada `(hover: hover) and (pointer: fine)`; di perangkat sentuh gambar tampil statis.
- **Transisi detail proyek**: View Transitions API (`view-transition-name` per slug) dengan fallback fade; aktifkan hanya jika didukung browser.
- **Menu mobile**: elemen `<dialog>` atau focus trap manual; Esc menutup, fokus kembali ke tombol menu, scroll body dikunci.
- **Lightbox**: `<dialog>`, tombol Prev/Next dan panah keyboard, Esc menutup, fokus dikembalikan.
- **Gambar**: `next/image` dengan `sizes` benar, `priority` hanya untuk gambar hero. Semua `alt` bermakna.
- **Fallback aset kosong** (agar build tetap jalan sebelum Yoga mengisi file):
  - Foto hero tidak ada: tampilkan blok inisial "YA" bergaya sederhana, bukan foto palsu.
  - Screenshot tidak ada: tampilkan blok netral berisi judul proyek, jangan tampilkan mockup palsu.
  - `cv.pdf` tidak ada: tombol Download CV disembunyikan.
  - Sertifikat kosong: pesan "Certificates will be added soon."
  - Gunakan pengecekan `fs.existsSync` di server atau flag `available` pada data.
- **Stats** (1+ tahun, 10+ proyek, 5+ klien) hanya dari CONTENT.md; jangan dihitung otomatis.

## Form kontak
- Skema Zod dipakai bersama di client dan server (`lib/validation.ts`).
- Honeypot: field tersembunyi `website`; jika terisi, balas sukses palsu tanpa mengirim.
- Batas kirim: 3 kirim per 10 menit per IP (`x-forwarded-for`). Penyimpanan in-memory tidak andal di serverless, jadi catat keterbatasan ini di README. Opsi lebih kuat (Upstash/Vercel KV) hanya dengan persetujuan Yoga karena menambah dependency.
- Email dikirim ke alamat di env `CONTACT_TO_EMAIL` (nilainya email di CONTENT.md), `reply-to` = email pengunjung. Escape input sebelum dimasukkan ke HTML email atau gunakan teks biasa.
- Jangan pernah mengembalikan pesan error mentah dari Resend ke klien.
- Env: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`.
- Tanpa domain terverifikasi di Resend, pengirim memakai `onboarding@resend.dev` (hanya bisa kirim ke email pemilik akun, cukup untuk uji).

## SEO
- `generateMetadata` per halaman dan per proyek; `metadataBase` dari `NEXT_PUBLIC_SITE_URL`.
- Open Graph image dibuat dengan `opengraph-image.tsx` (teks nama dan peran, tanpa gambar karangan).
- JSON-LD `Person` di Home.
- `sitemap.ts` mencakup semua slug proyek.

## Aksesibilitas
- Skip link "Skip to content" di awal halaman.
- Satu `<h1>` per halaman, hierarki heading berurutan.
- `aria-current="page"` pada link navbar aktif.
- Fokus terlihat: outline 2px aksen, offset 2px.
- Status form diumumkan lewat `aria-live="polite"`; error terkait field lewat `aria-describedby`.
- Kontras sudah memenuhi AA untuk pasangan token di DESIGN.md; cek ulang bila warna diubah.

## Dependency yang diizinkan
`next`, `react`, `typescript`, `tailwindcss`, `motion`, `resend`, `zod`, ESLint/Prettier bawaan. Selain itu bertanya dulu (mis. ikon: gunakan SVG inline, bukan library ikon, kecuali disetujui).

## Deploy (Vercel)
Set env di dashboard, domain kustom, cek `NEXT_PUBLIC_SITE_URL`, lalu jalankan Lighthouse di URL produksi.
