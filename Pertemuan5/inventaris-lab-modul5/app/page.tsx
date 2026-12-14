import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { createBarang, deleteBarang } from "./actions";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const keyword = (q ?? "").trim();

  // READ + SEARCH: contains pada findMany
  const daftarBarang = await prisma.barang.findMany({
    where: keyword
      ? { nama: { contains: keyword, mode: "insensitive" } }
      : undefined,
    orderBy: { id: "desc" },
  });

  const hariIni = new Date().toISOString().slice(0, 10);

  return (
    <>
      <h1>Inventaris Barang Lab</h1>
      <p className="sub">Next.js + Prisma + Supabase</p>

      {/* CREATE */}
      <section className="card">
        <h3 style={{ marginTop: 0 }}>Tambah Barang</h3>
        <form action={createBarang} className="row">
          <label>
            Nama barang
            <input type="text" name="nama" required placeholder="Contoh: Oscilloscope" />
          </label>
          <label>
            Jumlah
            <input type="number" name="jumlah" min={0} defaultValue={1} required />
          </label>
          <label>
            Tanggal masuk
            <input type="date" name="tanggalMasuk" defaultValue={hariIni} required />
          </label>
          <label className="check">
            <input type="checkbox" name="tersedia" defaultChecked /> Tersedia
          </label>
          <button type="submit">Simpan</button>
        </form>
      </section>

      {/* SEARCH */}
      <section className="card">
        <form method="GET" className="row">
          <label style={{ flex: 1 }}>
            Cari nama barang
            <input type="search" name="q" defaultValue={keyword} placeholder="Kata kunci..." />
          </label>
          <button type="submit">Cari</button>
          {keyword && (
            <Link href="/" className="btn light">
              Reset
            </Link>
          )}
        </form>
      </section>

      {/* READ */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Jumlah</th>
            <th>Status</th>
            <th>Tanggal Masuk</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {daftarBarang.length === 0 ? (
            <tr>
              <td colSpan={6} className="empty">
                {keyword ? `Tidak ada barang dengan kata kunci "${keyword}".` : "Belum ada data."}
              </td>
            </tr>
          ) : (
            daftarBarang.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.nama}</td>
                <td>{b.jumlah}</td>
                <td>
                  <span className={`badge ${b.tersedia ? "ok" : "no"}`}>
                    {b.tersedia ? "Tersedia" : "Tidak tersedia"}
                  </span>
                </td>
                <td>{b.tanggalMasuk.toISOString().slice(0, 10)}</td>
                <td>
                  <div className="actions">
                    <Link href={`/barang/${b.id}/edit`} className="btn light">
                      Edit
                    </Link>
                    {/* DELETE */}
                    <form action={deleteBarang.bind(null, b.id)}>
                      <button type="submit" className="danger">
                        Hapus
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}
