# Laporan Tugas Terstruktur — Modul 4 Praktikum Web
**Tema Proyek:** EventKampus (Manajemen Daftar Event Kampus)  
**Teknologi:** Next.js 16.5.0 (App Router), React 19, Tailwind CSS, Route Handlers API

---

## 1. Deskripsi & Struktur Folder Proyek

**EventKampus** adalah aplikasi web manajemen agenda dan acara kampus (seminar, workshop, lomba, dan kegiatan UKM). Aplikasi ini memisahkan tampilan antarmuka interaktif (*Client Component*), halaman pengambil data API publik (*Server Component*), serta backend REST API internal (*Route Handlers*) di dalam satu proyek Next.js 16.

```text
event-kampus-modul4/
├── lib/
│   └── eventStore.js                          # Penyimpanan data event di memori server (globalThis)
├── app/
│   ├── layout.js                              # Root Layout & navigasi utama
│   ├── globals.css                            # Konfigurasi Tailwind CSS
│   ├── page.js                                # Halaman utama Manajemen Event
│   ├── components/
│   │   └── KatalogEventClient.js              # Client Component CRUD terhubung ke /api/events
│   ├── referensi/
│   │   ├── page.js                            # Server Component: daftar topik dari DummyJSON API
│   │   ├── loading.js                         # Loading UI otomatis saat fetch daftar topik
│   │   ├── error.js                           # Error boundary ('use client') dengan tombol reset()
│   │   └── [id]/
│   │       ├── page.js                        # Server Component detail topik + validasi notFound()
│   │       ├── loading.js                     # Loading UI halaman detail
│   │       ├── error.js                       # Error boundary halaman detail
│   │       └── not-found.js                   # Tampilan 404 saat ID tidak ditemukan
│   └── api/
│       └── events/
│           ├── route.js                       # GET (daftar/cari/filter) & POST (tambah event)
│           └── [id]/
│               └── route.js                   # GET (detail), PATCH (ubah status/kuota), DELETE
├── postman/
│   └── EventKampus_API.postman_collection.json # Koleksi Postman siap impor (11 skenario uji)
├── screenshots/
│   ├── 01-dashboard-event.png                 # Tangkapan layar halaman utama EventKampus
│   ├── 02-referensi-publik.png                # Tangkapan layar halaman API publik (/referensi)
│   ├── 03-referensi-detail.png                # Tangkapan layar detail topik (/referensi/1)
│   └── 04-referensi-404.png                   # Tangkapan layar validasi notFound() (/referensi/999999)
└── LAPORAN.md                                 # Laporan tugas terstruktur
```

---

## 2. Penjelasan Implementasi

### a. Konsumsi API Publik Gratis (Server Component)
- Halaman `app/referensi/page.js` adalah *async Server Component* yang mengambil daftar referensi topik diskusi/seminar dari API publik gratis `https://dummyjson.com/posts?limit=6` menggunakan `fetch(..., { cache: 'no-store' })`.
- Halaman `app/referensi/[id]/page.js` membaca parameter dinamis dengan `const { id } = await params;` sesuai aturan Next.js 16, lalu mengambil detail satu topik dari `https://dummyjson.com/posts/${id}`. Apabila API mengembalikan status `404`, halaman langsung memanggil `notFound()` sehingga `app/referensi/[id]/not-found.js` tampil.
- Masing-masing rute dilengkapi `loading.js` (tampilan *skeleton* saat proses *fetching*) dan `error.js` (`'use client'`) untuk menangani galat jaringan beserta tombol muat ulang (`reset()`).

### b. Route Handlers CRUD & Validasi (`/api/events` & `/api/events/[id]`)
- `lib/eventStore.js` menyimpan 4 event kampus awal pada `globalThis.daftarEventStore` agar data tidak hilang saat *Hot Reload*.
- `app/api/events/route.js`:
  - `GET`: mendukung query `?cari=...` (pencarian judul/lokasi) dan `?kategori=...`, mengembalikan status `200 OK` dengan format `{ total, data }`.
  - `POST`: memvalidasi body JSON (`judul`, `tanggal`, `lokasi` wajib diisi, `kategori` valid, `kuota > 0`). Jika tidak valid atau JSON rusak, mengembalikan `400 Bad Request`; jika valid, menambah data baru dan mengembalikan `201 Created`.
- `app/api/events/[id]/route.js`:
  - Seluruh handler (`GET`, `PATCH`, `DELETE`) membaca ID dengan `const { id } = await params;` dan mengecek keberadaan data. Jika ID tidak ditemukan atau bukan bilangan bulat positif, mengembalikan `404 Not Found`.
  - `PATCH`: menerima pembaruan sebagian (`dibuka`, `kuota`, `judul`, `lokasi`, `tanggal`, `kategori`), memvalidasi tipe dan nilai (mengembalikan `400 Bad Request` bila tidak valid), lalu mengembalikan `200 OK`.
  - `DELETE`: menghapus event berdasarkan ID dan mengembalikan `200 OK`.

### c. Integrasi Frontend Client Component (`KatalogEventClient.js`)
- Komponen `app/components/KatalogEventClient.js` menggunakan `'use client'`, `useState`, dan `useEffect` untuk memuat data awal dari `/api/events`.
- Menyediakan ringkasan KPI (*Total Event*, *Dibuka*, *Ditutup*), form tambah event (`POST /api/events`) beserta tampilan pesan error validasi, fitur pencarian & filter kategori (`GET /api/events?cari=...&kategori=...`), tombol buka/tutup pendaftaran (`PATCH /api/events/[id]`), fitur edit kuota inline (`PATCH /api/events/[id]`), serta tombol hapus event (`DELETE /api/events/[id]`).

---

## 3. Tangkapan Layar Aplikasi Web

1. **Halaman Utama Manajemen Event (`/`)**  
   ![Dashboard EventKampus](screenshots/01-dashboard-event.png)

2. **Halaman Referensi Topik API Publik (`/referensi`)**  
   ![Halaman Referensi Topik](screenshots/02-referensi-publik.png)

3. **Halaman Detail Topik (`/referensi/1`)**  
   ![Detail Referensi Topik](screenshots/03-referensi-detail.png)

4. **Halaman Validasi 404 Not Found (`/referensi/999999`)**  
   ![Halaman 404 Not Found](screenshots/04-referensi-404.png)

---

## 4. Bukti Hasil Uji Endpoint API (11 Skenario Sukses & Error)

Seluruh skenario berikut telah disediakan dalam koleksi Postman [`postman/EventKampus_API.postman_collection.json`](postman/EventKampus_API.postman_collection.json) dan diuji langsung terhadap server Next.js pada `http://localhost:3000`:

| No | Skenario Uji | Metode & Endpoint | Kode Status | Ringkasan Respon JSON |
|---|---|---|---|---|
| 1 | Ambil semua event | `GET /api/events` | **200 OK** | `{"total": 4, "data": [...]}` |
| 2 | Cari & filter kategori | `GET /api/events?cari=workshop&kategori=Workshop` | **200 OK** | `{"total": 1, "data": [{"id": 2, "judul": "Workshop Next.js 16 & REST API", ...}]}` |
| 3 | Detail event ID valid | `GET /api/events/1` | **200 OK** | `{"data": {"id": 1, "judul": "Seminar AI & Masa Depan Karir IT", ...}}` |
| 4 | Detail event ID fiktif | `GET /api/events/999` | **404 Not Found** | `{"pesan": "Event dengan ID 999 tidak ditemukan."}` |
| 5 | Tambah event baru | `POST /api/events` | **201 Created** | `{"pesan": "Event kampus berhasil ditambahkan.", "data": {"id": 5, "judul": "Kuliah Umum Cloud & DevOps", ...}}` |
| 6 | Validasi input kosong/kuota 0 | `POST /api/events` | **400 Bad Request** | `{"pesan": "Judul, tanggal, dan lokasi event wajib diisi."}` |
| 7 | Ubah status & kuota event | `PATCH /api/events/1` | **200 OK** | `{"pesan": "Data event berhasil diperbarui.", "data": {"id": 1, ..., "kuota": 175, "dibuka": false}}` |
| 8 | Validasi PATCH kuota <= 0 | `PATCH /api/events/1` | **400 Bad Request** | `{"pesan": "Kuota peserta harus berupa angka lebih dari 0."}` |
| 9 | PATCH ID fiktif | `PATCH /api/events/999` | **404 Not Found** | `{"pesan": "Event dengan ID 999 tidak ditemukan."}` |
| 10 | Hapus event ID 3 | `DELETE /api/events/3` | **200 OK** | `{"pesan": "Event dengan ID 3 berhasil dihapus."}` |
| 11 | DELETE ID fiktif | `DELETE /api/events/999` | **404 Not Found** | `{"pesan": "Event dengan ID 999 tidak ditemukan."}` |

### Cara Mengimpor & Mengambil Screenshot di Postman Desktop
1. Pastikan server Next.js berjalan (`npm run dev` pada `http://localhost:3000`).
2. Buka aplikasi **Postman Desktop**, klik **Import**, lalu pilih file `postman/EventKampus_API.postman_collection.json`.
3. Jalankan ke-11 request pada koleksi **EventKampus API - Modul 4** secara berurutan dan lampirkan tangkapan layar hasil Postman Desktop pada dokumen pengumpulan akhir bila diminta dosen/asisten lab.
