# Portofolio — Natanael Wongkar

Website portofolio statis untuk **Natanael Wongkar** — Mahasiswa S1 Manajemen FEB Universitas Palangka Raya, Wakil Ketua Umum KSPM GI-BEI UPR, dan 2× Finalis Nasional Kompetisi Riset Saham 2026 (`PGEO` & `BUVA`).

**Situs Live:** https://edison01-source.github.io/portofolio-natanael/

## Fitur Utama
- **Equity Research Showcase (`IDX: PGEO` & `IDX: BUVA`)** lengkap dengan grafik rentang valuasi **Football Field**, 4 pilar kontribusi analitis (*Business Description*, *Macroeconomic*, *Industry Overview*, *ESG*), modal ringkasan detail, *disclaimer* riset akademis, dan **PDF Ringkasan 1 Halaman** versi publik (bebas halaman tanda tangan/NIM).
- **Proyek & Inisiatif:** Sorotan proyek open-source [Stocklab by Money Lab](https://github.com/Edison01-source/stocklab) (multiplayer LAN/Wi-Fi) dan film pendek *"Save Our Borneo"* (Juara 3, 2026).
- **Pengalaman & Pendidikan Interaktif:** Filter tab (*Organisasi*, *Pengalaman Kerja*, *Pendidikan*).
- **Dokumentasi & Karya (10 Item):** Tata letak editorial `2-3-3-2` berbasis urutan gengsi dengan filter kategori dan **Lightbox** bernavigasi keyboard.
- **Dwibahasa (`ID / EN`) & Mode Gelap (*Dark Mode*):** Tersimpan otomatis di `localStorage`.
- **SEO & Berbagi Sosial:** Favicon SVG `NW`, kartu `og-preview.jpg` (`1200×630`), dan data terstruktur `JSON-LD (Person)`.
- **Unduh CV Publik (PDF):** Versi ATS 1 halaman bebas data sensitif di `assets/downloads/CV_Natanael_Wongkar.pdf`.

## Struktur Folder
```text
.
├── index.html
├── style.css
├── app.js
├── .nojekyll
└── assets/
    ├── favicon.svg
    ├── downloads/
    │   ├── CV_Natanael_Wongkar.pdf
    │   ├── PGEO_Executive_Summary_Natanael_Wongkar.pdf
    │   └── BUVA_Executive_Summary_Natanael_Wongkar.pdf
    └── images/
        ├── og-preview.jpg
        └── ... (10 foto dokumentasi & poster teroptimasi)
```

## Menghubungkan Form Kontak Langsung (Opsional)
Saat ini form kontak membuka aplikasi email (`mailto:`) dengan tombol salin draf. Untuk pengiriman langsung ke inbox Gmail via Formspree:
1. Buat form gratis di [Formspree](https://formspree.io/) dengan email tujuan `natanaelwongkar14@gmail.com`.
2. Isi konstanta `FORM_ENDPOINT` di bagian atas `app.js` dengan URL endpoint Formspree Anda (contoh: `"https://formspree.io/f/xxxxxxx"`).
