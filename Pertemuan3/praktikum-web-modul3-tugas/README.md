# GameVault — Tugas Terstruktur 3 (Next.js 16)

Platform web katalog game digital bertema minimalis monokrom (hitam & putih) yang dibangun menggunakan **Next.js 16 App Router**, **React 19**, **Tailwind CSS v4**, dan **TypeScript**.

Dibuat oleh:
* **Nama**: Rafli Tya Rahman (Raflitya)
* **NIM**: 243040095
* **Kelas**: C
* **Repositori GitHub**: [https://github.com/raflitya/PrakWeb2026_C_243040095](https://github.com/raflitya/PrakWeb2026_C_243040095)

---

## 🎯 Pemenuhan Rubrik Penilaian (Sangat Baik 85 - 100)
1. **Root Layout & Active Link**:
   * Root Layout (`app/layout.tsx`) membungkus seluruh aplikasi.
   * Active Link dinamis menggunakan `usePathname()` pada `components/Navbar.tsx` dengan highlight kontras putih.
2. **Minimal 3 Halaman Statis**:
   * `/` (Beranda)
   * `/about` (Tentang Pengembang & Rubrik)
   * `/contact` (Pusat Bantuan & FAQ)
3. **Nested Layout**:
   * `app/games/layout.tsx` membungkus seluruh sub-katalog game dengan sub-header khusus direktori.
4. **Dynamic Route `[id]` dengan `await params` & `notFound()`**:
   * `app/games/[id]/page.tsx` memproses parameter rute secara asinkron (`const { id } = await params;`) dan memanggil `notFound()` saat ID tidak valid.
5. **Custom Not Found Pages**:
   * `app/not-found.tsx` dan `app/games/[id]/not-found.tsx` bertema monokrom.
6. **Server vs Client Component**:
   * Direktif `'use client'` hanya diisolasi pada komponen interaktif (`Navbar.tsx`, `GameFilter.tsx`, `WishlistButton.tsx`). Seluruh halaman rute utama tetap berupa Server Components.

---

## 🚀 Cara Menjalankan

```bash
cd praktikum-web-modul3
npm run dev
```

Akses aplikasi di browser: **http://localhost:3000**
