# PRD: Website Portofolio Yoga Adi Pratama

## 1. Latar belakang
Portofolio lama (https://www.yogaaprtamaa.my.id/) berupa satu halaman. Versi baru dipisah menjadi beberapa halaman, menampilkan proyek lebih jelas, dan punya halaman sertifikat. Proyek dummy di web lama tidak dibawa.

## 2. Tujuan
Pengunjung paham dalam 30 detik siapa Yoga, apa yang bisa dikerjakan, melihat bukti proyek, lalu menghubungi.

## 3. Pengguna
| Pengguna | Kebutuhan |
|---|---|
| Recruiter | Ringkasan skill, proyek, CV |
| Calon klien | Layanan, contoh hasil, kontak cepat (WhatsApp) |
| Developer lain | Detail teknis, link GitHub |

## 4. Halaman dan kebutuhan

### Global
- Navbar: Home, Projects, Certificates, About, Contact, Download CV, toggle tema. Halaman aktif ditandai.
- Di bawah 768px: menu layar penuh, bisa ditutup dengan Esc, fokus terkunci di dalam menu.
- Footer: email, GitHub, LinkedIn, Instagram, WhatsApp.
- Tema mengikuti sistem, pilihan pengguna disimpan.

### Home `/`
Hero (nama, peran, intro, foto, tombol View projects dan Contact me), angka ringkas, 4 proyek unggulan, layanan, skill ringkas, ajakan kontak.

### Projects `/projects`
Semua proyek. Filter: All, Laravel, React, Native PHP. Filter tersimpan di query URL.

### Project detail `/projects/[slug]`
Ringkasan, masalah, fitur, peran, teknologi, screenshot, link repo, proyek berikutnya. Bagian tanpa data disembunyikan. Tanpa repo = tombol repo tidak muncul.

### Certificates `/certificates`
Galeri: judul, penerbit, tahun, gambar, link verifikasi. Lightbox bisa dipakai dengan keyboard. Jika data masih kosong, tampilkan pesan "Certificates will be added soon." dan jangan buat data palsu.

### About `/about`
Cerita singkat, layanan, skill per kategori, timeline pendidikan dan pengalaman (disembunyikan jika kosong).

### Contact `/contact`
- Field: name (wajib, 2-80), email (wajib, valid), message (wajib, 10-2000).
- Server Action, validasi Zod, kirim lewat Resend.
- State: idle, sending, success, error. Input tidak hilang saat gagal.
- Anti-spam: honeypot dan batas kirim sederhana.
- Selalu tampilkan alternatif email dan WhatsApp.

### 404
Pesan singkat dan link ke Home serta Projects.

## 5. Non-fungsional
- Responsive 360px ke atas, tanpa scroll horizontal, area sentuh minimal 44px.
- Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO).
- WCAG AA: kontras, navigasi keyboard, fokus terlihat, alt text.
- SEO: metadata per halaman, Open Graph, sitemap.ts, robots.ts.

## 6. Di luar cakupan
CMS, database, login, blog, multi-bahasa.

## 7. Kriteria selesai
- Semua halaman berfungsi di 360, 768, 1440px.
- Form berhasil mengirim email sungguhan.
- `npm run build` dan lint tanpa error.
- Tidak ada placeholder atau data karangan yang tampil di produksi.
