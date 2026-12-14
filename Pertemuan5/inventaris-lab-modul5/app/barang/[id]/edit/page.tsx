
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { updateBarang } from "@/app/actions";

interface EditBarangProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditBarang({
  params,
}: EditBarangProps) {
  const { id } = await params;

  const barangId = Number(id);

  if (!Number.isInteger(barangId) || barangId <= 0) {
    notFound();
  }

  const barang = await prisma.barang.findUnique({
    where: {
      id: barangId,
    },
  });

  if (!barang) {
    notFound();
  }

  return (
    <>
      <h1>Edit Barang</h1>

      <p className="sub">ID #{barang.id}</p>

      <section className="card">
        <form
          action={updateBarang.bind(null, barang.id)}
          className="row"
        >
          <label>
            Nama Barang
            <input
              type="text"
              name="nama"
              defaultValue={barang.nama}
              required
            />
          </label>

          <label>
            Jumlah
            <input
              type="number"
              name="jumlah"
              min={0}
              defaultValue={barang.jumlah}
              required
            />
          </label>

          <label>
            Tanggal Masuk
            <input
              type="date"
              name="tanggalMasuk"
              defaultValue={barang.tanggalMasuk
                .toISOString()
                .slice(0, 10)}
              required
            />
          </label>

          <label className="check">
            <input
              type="checkbox"
              name="tersedia"
              defaultChecked={barang.tersedia}
            />
            Tersedia
          </label>

          <button type="submit">
            Simpan Perubahan
          </button>

          <Link href="/" className="btn light">
            Batal
          </Link>
        </form>
      </section>
    </>
  );
}
