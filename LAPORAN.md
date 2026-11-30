# LAPORAN TUGAS TERSTRUKTUR 3
## PRAKTIKUM PEMROGRAMAN WEB 2026 (NEXT.JS 16 APP ROUTER)

---

### IDENTITAS MAHASISWA
* **Nama Lengkap**: Rafli Tya Rahman (Raflitya)
* **Nomor Induk Mahasiswa (NIM)**: 243040095
* **Kelas**: C
* **Program Studi**: Teknik Informatika
* **Fakultas**: Fakultas Teknik - Universitas Pasundan
* **Tautan Repositori GitHub**: [https://github.com/raflitya/PrakWeb2026_C_243040095](https://github.com/raflitya/PrakWeb2026_C_243040095)

---

## 1. RINGKASAN PROYEK & KONSEP DESAIN

### A. Tema Proyek: GameVault (Katalog & Penjualan Game Digital)
Aplikasi ini merupakan katalog dan platform informasi game digital sederhana dengan tema monokrom (hitam dan putih) yang elegan, modern, dan mudah digunakan. Aplikasi ini dibangun secara terstruktur sesuai kriteria tugas:
1. **Beranda (`/`)**: Menampilkan sorotan game pilihan (*Elden Ring*, *Cyberpunk 2077*, *Black Myth: Wukong*) dan keunggulan platform.
2. **Katalog Game (`/games`)**: Fitur pencarian instan dan penyaringan berdasarkan kategori genre game secara real-time.
3. **Detail Game Dinamis (`/games/[id]`)**: Menampilkan foto, harga lisensi resmi dalam Rupiah, ulasan, serta rincian spesifikasi minimum PC (OS, CPU, RAM, GPU, Penyimpanan).
4. **Tentang Pengembang (`/about`)**: Informasi identitas mahasiswa dan pemenuhan kriteria rubrik tugas.
5. **Pusat Bantuan (`/contact`)**: FAQ seputar pembelian game dan kontak dukungan.

### B. Konsep Warna (Monokrom Hitam & Putih):
* **Background**: Hitam pekat (`#09090b` dan `#000000`)
* **Elemen Kartu & Panel**: Zinc gelap (`#18181b` dan `#09090b`) dengan border abu-abu halus (`#27272a`)
* **Teks & Tombol Aksi**: Putih bersih (`#fafafa` / `#ffffff`) dan teks sekunder abu-abu terang (`#a1a1aa`)
* **Gaya Desain**: Bersih, minimalis, kontras tinggi, dan tidak norak.

---

## 2. PEMENUHAN SPESIFIKASI TUGAS & RUBRIK PENILAIAN (SANGAT BAIK: 85 - 100)

| No | Syarat Tugas / Rubrik | File Implementasi | Penjelasan Teknis & Bukti |
|:---|:---|:---|:---|
| 1 | **Root Layout & Active Link** | `app/layout.tsx`<br>`components/Navbar.tsx` | Root Layout membungkus seluruh aplikasi secara konsisten. Komponen `Navbar` mendeteksi rute aktif menggunakan hook Next.js `usePathname()` dan memberikan highlight tombol putih kontras pada menu yang sedang dibuka. |
| 2 | **Minimal 3 Halaman Statis** | `app/page.tsx`<br>`app/about/page.tsx`<br>`app/contact/page.tsx` | Memiliki 3 halaman statis: Beranda (`/`), Profil Pengembang (`/about`), dan Pusat Bantuan (`/contact`) yang dirender sebagai Server Components. |
| 3 | **1 Nested Layout** | `app/games/layout.tsx` | Layout bersarang khusus untuk sub-direktori `/games` yang membungkus katalog dan seluruh halaman detail game dengan sub-header khusus tanpa menduplikasi navbar utama. |
| 4 | **1 Dynamic Route `[id]` dengan `await params`** | `app/games/[id]/page.tsx` | Menggunakan dynamic route `app/games/[id]/page.tsx`. Parameter URL di-handle secara asinkron menggunakan sintaks Next.js 16: `const { id } = await params;` dan mengambil data melalui fungsi `getGameById(id)`. |
| 5 | **Penanganan `notFound()` & `not-found.js`** | `app/not-found.tsx`<br>`app/games/[id]/not-found.tsx` | Jika ID game yang dicari tidak ada dalam basis data, fungsi `notFound()` dari `next/navigation` langsung dipanggil dan merender antarmuka 404 minimalis dengan tombol kembali ke katalog. |
| 6 | **Pemisahan Server vs Client Component** | Halaman vs `components/` | Direktif `'use client'` **hanya** dipasang pada komponen interaktif (`Navbar.tsx` untuk usePathname, `GameFilter.tsx` untuk pencarian & filter, dan `WishlistButton.tsx` untuk toggle wishlist). Seluruh halaman rute utama tetap berupa Server Components berkecepatan tinggi. Bebas error konsol. |
| 7 | **Navigasi Menggunakan `<Link>`** | Seluruh Komponen | Semua navigasi internal antar halaman menggunakan komponen `<Link>` dari `next/link`. |

---

## 3. PETA STRUKTUR DIREKTORI (APP ROUTER)

```
praktikum-web-modul3/
├── app/
│   ├── layout.tsx                 # [Root Layout] Metadata global, Navbar monokrom, Footer
│   ├── globals.css                # Styling monokrom hitam & putih Tailwind CSS
│   ├── page.tsx                   # [Halaman Statis 1] Beranda: Hero showcase & game unggulan
│   ├── not-found.tsx              # Custom 404 Root Error Page
│   ├── about/
│   │   └── page.tsx               # [Halaman Statis 2] Profil Mahasiswa (243040095) & Rubrik
│   ├── contact/
│   │   └── page.tsx               # [Halaman Statis 3] Pusat Bantuan, FAQ, & Kontak
│   └── games/
│       ├── layout.tsx             # [Nested Layout] Sub-header direktori katalog game
│       ├── page.tsx               # Katalog Game: Menyediakan data ke komponen filter
│       └── [id]/
│           ├── page.tsx           # [Dynamic Route] Detail Game (await params + notFound())
│           └── not-found.tsx      # Custom 404 khusus jika ID game tidak valid
├── components/
│   ├── Navbar.tsx                 # [Client Component] Active link via usePathname(), menu responsif
│   ├── Footer.tsx                 # [Server Component] Informasi hak cipta & identitas mahasiswa
│   ├── GameCard.tsx               # [Server Component] Kartu game monokrom dengan tautan <Link>
│   ├── GameFilter.tsx             # [Client Component] Pencarian real-time & filter kategori
│   └── WishlistButton.tsx         # [Client Component] Toggle wishlist interaktif
├── data/
│   └── games.ts                   # Basis data 6 game (spesifikasi PC, harga rupiah, review)
├── next.config.ts                 # Konfigurasi Next.js 16
├── package.json                   # Dependensi Next.js 16, React 19, Tailwind CSS v4
├── tsconfig.json                  # Konfigurasi TypeScript & path alias @/*
└── LAPORAN.md                     # Berkas laporan terstruktur ini
```

---

## 4. DAFTAR PANDUAN SCREENSHOT UNTUK LAPORAN

Ambil tangkapan layar (*screenshot*) pada halaman-halaman berikut saat server lokal berjalan di `http://localhost:3000`:

1. **Screenshot 1 — Halaman Beranda / Home (`/`)**: Menampilkan Hero Banner dan kartu game unggulan bertema hitam-putih.
2. **Screenshot 2 — Halaman Katalog Game (`/games`)**: Menunjukkan Nested Layout dan filter kategori game.
3. **Screenshot 3 — Halaman Detail Game Dinamis (`/games/cyberpunk-2077` atau `/games/elden-ring`)**: Menampilkan detail game, harga, dan tabel spesifikasi PC minimum.
4. **Screenshot 4 — Komponen Interaktif (Wishlist & Beli)**: Menampilkan tombol wishlist dan notifikasi interaktif.
5. **Screenshot 5 — Halaman Tentang Kami (`/about`)**: Menampilkan profil mahasiswa (Rafli Tya Rahman, 243040095, Kelas C).
6. **Screenshot 6 — Halaman Bantuan (`/contact`)**: Menampilkan FAQ dan kontak bantuan.
7. **Screenshot 7 — Halaman 404 Not Found (`/games/game-tidak-ada`)**: Menunjukkan halaman error 404 kustom.
8. **Screenshot 8 — Bukti Active Link**: Menunjukkan tombol navbar yang aktif berwarna putih solid sesuai halaman yang dibuka.
9. **Screenshot 9 — Terminal Build Berhasil**: Menunjukkan hasil perintah `npm run build` yang sukses tanpa error.

---

## 5. CARA MENJALANKAN DI LOCALHOST

```bash
# 1. Pindah ke direktori tugas modul 3
cd praktikum-web-modul3

# 2. Jalankan server pengembangan
npm run dev

# 3. Atau jalankan versi produksi (optimized build)
npm run build
npm start
```

Akses di peramban: 👉 **[http://localhost:3000](http://localhost:3000)**
