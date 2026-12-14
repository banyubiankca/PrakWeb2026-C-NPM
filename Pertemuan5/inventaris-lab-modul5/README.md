# Inventaris Barang Lab (Next.js + Prisma + Supabase)

## Cara menjalankan
1. Buat project di https://supabase.com, lalu salin connection string dari
   Project Settings > Database.
2. `cp .env.example .env` lalu isi `DATABASE_URL` dan `DIRECT_URL`.
3. `npm install`
4. `npx prisma db push`   (membuat tabel `barang` di Supabase)
5. `npm run dev` lalu buka http://localhost:3000
6. Cek tabel di Supabase > Table Editor > `barang`.

## Fitur
- Model `Barang` (id Int, nama String, jumlah Int, tersedia Boolean, tanggalMasuk DateTime)
- CRUD lewat Server Actions (`app/actions.ts`)
- Pencarian `contains` pada `prisma.barang.findMany` (`app/page.tsx`)
