# Personal Digital CV · Indi Laura Sari

Website CV pribadi bertema **bunga sakura** (桜), dibuat untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** dengan metode *Vibe Coding* (dibantu AI Coding Agent).

**Live demo:** _isi dengan link Vercel setelah deploy_
**Repository:** https://github.com/IndiLauraSari/personal-digital-cv

## Tentang proyek

Website ini menampilkan profil, pendidikan, skills, pengalaman, proyek, sertifikat, dan kontak Indi Laura Sari, mahasiswa D4 Teknik Telekomunikasi, Politeknik Negeri Semarang. Desainnya terinspirasi dari suasana hanami (melihat bunga sakura) sebagai wujud keinginan untuk pergi ke Jepang suatu hari nanti.

## Fitur

- Kelopak sakura jatuh (canvas) yang bereaksi terhadap kursor dan scroll, bisa dimatikan lewat tombol di navigasi
- Mode terang (pagi hanami) dan mode gelap (malam hanami), mengikuti pengaturan perangkat dan tersimpan di browser
- Tombol **Unduh CV** (PDF)
- Teks mengetik di bagian hero, animasi muncul saat di-scroll, hitung angka, dan bar progres scroll
- Tab Pengalaman Kerja / Organisasi, filter proyek (Semua, IoT, Web, Antena), dan jendela detail proyek
- Efek kartu miring 3D pada kartu proyek (desktop)
- Form kontak yang membuka aplikasi email, serta tombol salin email
- Responsif untuk desktop, tablet, dan smartphone; mendukung navigasi keyboard dan `prefers-reduced-motion`

## Teknologi

- HTML5
- CSS3 (custom properties, grid, flexbox, `color-mix`)
- JavaScript (vanilla, tanpa library)
- Font: Cormorant Garamond, Noto Serif JP, Plus Jakarta Sans (Google Fonts)
- Hosting: Vercel (situs statis), source code di GitHub

Tidak ada backend dan tidak ada database.

## Struktur folder

```
personal-digital-cv/
├── index.html
├── style.css
├── script.js
├── vercel.json
├── README.md
└── assets/
    ├── foto-indi.jpg
    ├── favicon.svg
    └── CV_Indi_Laura_Sari.pdf
```

## Menjalankan di komputer

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8000
# lalu buka http://localhost:8000
```

## Deploy

1. Push repository ke GitHub (status Public).
2. Di [vercel.com](https://vercel.com), pilih **Add New → Project**, impor repository ini.
3. Framework Preset: **Other**, tanpa build command. Klik **Deploy**.

Setiap `git push` ke branch `main` akan otomatis memicu deploy ulang.

## Vibe Coding

Seluruh kode dibuat melalui percakapan dengan **Claude (Anthropic)** sebagai AI Coding Agent: dari penentuan tema, penyusunan struktur konten dari CV, penulisan HTML/CSS/JS, hingga pengujian tampilan dan perbaikan.

## Catatan privasi

Nomor telepon dan alamat tidak ditampilkan di website maupun di file CV yang bisa diunduh.
