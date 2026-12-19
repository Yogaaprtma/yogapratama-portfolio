# Aturan Agen: Portofolio Yoga Adi Pratama

## Baca dulu sebelum menulis kode
1. docs/PRD.md: apa yang dibangun dan kriteria selesai
2. docs/DESIGN.md: warna, font, layout, animasi
3. docs/CONTENT.md: seluruh data asli
4. docs/TECHNICAL.md: struktur folder, tipe data, keputusan teknis, form, SEO, a11y
5. docs/TASKS.md: urutan pengerjaan

Jika ada pertentangan: CONTENT.md untuk data, DESIGN.md untuk tampilan, PRD.md untuk fitur.

## Stack
Next.js stabil terbaru (App Router), TypeScript strict, Tailwind CSS, Motion, Resend, Zod. Deploy ke Vercel.

## Aturan kode
- Server Component sebagai default; "use client" hanya untuk bagian interaktif.
- Konten berada di /content sebagai data bertipe, tidak ditulis langsung di komponen.
- Warna hanya lewat token CSS variable.
- Gambar memakai next/image, font memakai next/font.
- Jangan menambah dependency di luar stack tanpa bertanya.
- Secret hanya di .env.local; sediakan .env.example.

## Larangan
- Jangan mengarang data: sertifikat, pengalaman, testimoni, angka, atau peran proyek. Data kosong diberi komentar TODO dan disembunyikan dari tampilan.
- Jangan memakai pola desain yang dilarang di docs/DESIGN.md.

## Cara kerja
- Kerjakan satu fase di TASKS.md, lalu berhenti dan laporkan hasilnya untuk saya review.
- Sebelum lapor: jalankan lint dan build, lalu cek lebar 360, 768, dan 1440px di browser, light dan dark mode.
- Centang task yang selesai di TASKS.md.
- Balas dalam bahasa Indonesia.
