# Portofolio Yoga Adi Pratama

Next.js (App Router), TypeScript, Tailwind CSS, Motion, Zod, Resend.

## Menjalankan
```bash
npm install
cp .env.example .env.local   # isi nilainya
npm run dev                  # http://localhost:3000
npm run lint
npm run build
```

## Environment
| Variabel | Fungsi |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL publik (sitemap, Open Graph, canonical) |
| `RESEND_API_KEY` | API key Resend |
| `CONTACT_TO_EMAIL` | Tujuan email form kontak |
| `CONTACT_FROM_EMAIL` | Pengirim, mis. `Portfolio <contact@domain-anda.com>`. Tanpa domain terverifikasi: `onboarding@resend.dev` (hanya bisa kirim ke email pemilik akun Resend) |

## Isi konten
Semua konten ada di `/content`. Bagian tanpa data otomatis disembunyikan.
- Foto: `public/yoga.png`. CV: `public/cv.pdf` (tombol Download CV muncul otomatis).
- Screenshot proyek: `public/projects/<slug>/...`, lalu tambahkan ke `images` di `content/projects.ts` beserta `role`, `problem`, `features`.
- Sertifikat: gambar di `public/certificates/`, data di `content/certificates.ts`.
- Pendidikan dan pengalaman: `content/timeline.ts`.

## Deploy (Vercel)
1. Import repo di Vercel.
2. Set semua environment variable di atas.
3. Deploy, lalu cek `NEXT_PUBLIC_SITE_URL` sesuai domain produksi dan jalankan Lighthouse.

## Catatan
- Rate limit form kontak bersifat in-memory (3 kirim per 10 menit per IP). Di serverless, memori tidak dibagi antar instance, jadi ini hanya perlindungan dasar. Untuk yang lebih kuat gunakan penyimpanan eksternal (mis. Upstash).
