# Desain

> Diperbarui: arah desain diganti dari "editorial" ke gaya clean ala Apple (referensi: ranggadwi.my.id) atas permintaan Yoga. Struktur dan konten tidak berubah.

## Arah
Bersih, lega, dan modern: latar putih dengan section abu lembut bergantian, kartu bersudut besar dengan bayangan halus, tombol pill, aksen biru. Header sticky dengan blur. Animasi halus saat scroll.

## Warna
| Token | Light | Dark |
|---|---|---|
| --bg | #FFFFFF | #000000 |
| --alt (section selang-seling) | #F5F5F7 | #111113 |
| --surface (kartu) | #FFFFFF | #1C1C1E |
| --text | #1D1D1F | #F5F5F7 |
| --muted | #6E6E73 | #A1A1A6 |
| --accent (teks, link) | #0066CC | #2997FF |
| --accent-solid (isi tombol, teks putih) | #0071E3 | #0071E3 |
| --line | #E8E8ED | #2C2C2E |

Gradient hanya untuk satu kata aksen pada judul hero dan angka statistik (biru ke indigo).

## Tipografi
- Satu font: Inter 400-800 (next/font)
- Hero clamp(2.75rem, 7vw, 5rem), h2 clamp(1.875rem, 4vw, 3rem), h3 1.375rem, body 1.0625rem
- Judul section: label kecil kapital berwarna aksen di atas judul (boleh), rata tengah

## Layout
- Container maks 1200px; padding 20px (HP), 32px (tablet), 48px (desktop)
- Jarak antar section 72px (HP), 112px (desktop); section bergantian putih dan abu
- Radius: kartu 24px, kontrol input 12px, tombol dan chip pill penuh
- Home: Hero (badge, nama, subjudul, chip teknologi, tombol, ikon sosial, foto bulat dengan cincin putus-putus dan kartu statistik melayang di desktop), About + statistik, Services (3 kartu ikon), Skills (kartu chip per kategori), Selected projects (grid kartu), CTA gelap
- Proyek: grid kartu 1/2/3 kolom; gambar atas (placeholder inisial bila belum ada screenshot), chip teknologi, judul, ringkasan
- Halaman dalam: header tengah dengan gradient lembut, lalu konten

## Animasi
| Momen | Perilaku | Durasi |
|---|---|---|
| Load Home | Nama muncul per baris dari balik mask, lalu foto | maks 900ms |
| Scroll | Section dan kartu muncul (opacity + naik 20px), sekali | 600ms |
| Hover kartu/tombol | Naik 2-8px, bayangan menguat | 300ms |
| Hero | Foto mengambang pelan, cincin berputar lambat, titik badge berdenyut | loop |
| Buka detail proyek | View Transitions pada gambar; fallback fade | 450ms |
| Filter proyek | Animasi layout kartu | 300ms |
| Menu mobile, lightbox | Buka/tutup halus | 250ms |

Easing: cubic-bezier(0.22, 1, 0.36, 1). Saat prefers-reduced-motion aktif, matikan gerak.

## Dilarang
Partikel, efek mengetik, progress bar atau persentase skill (tidak ada datanya), emoji sebagai ikon, testimoni atau angka karangan, glassmorphism berlebihan (blur hanya di header).
