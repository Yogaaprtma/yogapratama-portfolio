# Urutan pengerjaan (berhenti untuk review di akhir tiap fase)

Setiap fase selesai jika: lint dan build lulus, dicek di 360/768/1440px, light dan dark, lalu laporan singkat dibuat.

## Fase 1: Fondasi
- [x] Setup Next.js (App Router), TypeScript strict, Tailwind, ESLint
- [x] Token warna di globals.css + pemetaan Tailwind, font via next/font (Bricolage Grotesque, Instrument Sans)
- [x] Tema light/dark: ikuti sistem, simpan pilihan, tanpa flash saat load
- [x] content/types.ts dan isi /content dari CONTENT.md (profil, proyek + slug, sertifikat kosong, timeline kosong)
- [x] lib/site.ts, .env.example, aturan fallback aset kosong (lihat TECHNICAL.md)
- Selesai bila: halaman kosong tampil dengan font dan tema benar, tema bisa diganti tanpa kedip.

## Fase 2: Kerangka
- [x] Layout, skip link, navbar (aktif ditandai), toggle tema
- [x] Menu mobile layar penuh (Esc, focus trap, kunci scroll)
- [x] Footer dengan 5 kontak, halaman 404
- Selesai bila: navigasi penuh keyboard dapat dipakai, tidak ada scroll horizontal di 360px.

## Fase 3: Beranda
- [x] Hero (dengan fallback foto), stats
- [x] 4 proyek unggulan sebagai daftar baris (tanpa animasi dulu)
- [x] Layanan, skill ringkas, ajakan kontak
- Selesai bila: semua isi sesuai CONTENT.md, tidak ada pola yang dilarang di DESIGN.md.

## Fase 4: Halaman lain
- [x] Projects + filter via query URL
- [x] Project detail (bagian kosong disembunyikan, proyek berikutnya, generateStaticParams)
- [x] Certificates + lightbox keyboard + state kosong
- [x] About (timeline tersembunyi bila kosong)
- [x] Contact: Zod, Server Action, Resend, honeypot, rate limit, 4 state, input tetap saat gagal
- Selesai bila: form kontak terbukti mengirim email nyata (uji dengan kunci API Yoga).

## Fase 5: Animasi
- [x] Intro hero (maks 900ms)
- [x] Preview hover/fokus pada daftar proyek (pointer halus saja)
- [x] Shared element ke detail proyek + fallback fade
- [x] Animasi layout filter, menu mobile, lightbox
- [x] Reduced motion mematikan semua gerak
- Selesai bila: hanya transform/opacity/clip-path yang dianimasikan, tidak ada layout shift.

## Fase 6: Penutup
- [x] Metadata per halaman, Open Graph, JSON-LD, sitemap, robots
- [ ] Audit aksesibilitas (keyboard, kontras, alt, heading)
- [ ] Lighthouse 90+ keempat kategori (mobile)
- [x] README (menjalankan, env, deploy Vercel, keterbatasan rate limit)
- [ ] Checklist TODO Yoga di CONTENT.md: pastikan tidak ada placeholder tampil di produksi
