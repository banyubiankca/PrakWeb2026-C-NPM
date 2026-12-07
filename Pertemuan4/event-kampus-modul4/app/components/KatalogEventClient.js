'use client';

import { useEffect, useState } from 'react';

const KATEGORI_FILTER = ['Semua', 'Seminar', 'Workshop', 'Lomba', 'UKM'];
const KATEGORI_FORM = ['Seminar', 'Workshop', 'Lomba', 'UKM'];

export default function KatalogEventClient() {
  const [daftarEvent, setDaftarEvent] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');

  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('Seminar');
  const [tanggal, setTanggal] = useState('2027-01-15');
  const [lokasi, setLokasi] = useState('');
  const [kuota, setKuota] = useState('');

  const [editId, setEditId] = useState(null);
  const [editKuota, setEditKuota] = useState('');

  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [pesanSukses, setPesanSukses] = useState('');

  async function muatEvent(kata = cari, kat = filterKategori) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      const query = params.toString();
      const res = await fetch(query ? `/api/events?${query}` : '/api/events');
      if (!res.ok) throw new Error('Gagal memuat daftar event kampus.');
      const json = await res.json();
      setDaftarEvent(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let aktif = true;
    async function ambilAwal() {
      try {
        const res = await fetch('/api/events');
        if (!res.ok) throw new Error('Gagal memuat daftar event kampus.');
        const json = await res.json();
        if (aktif) {
          setDaftarEvent(json.data);
        }
      } catch (err) {
        if (aktif) {
          setPesanError(err.message);
        }
      } finally {
        if (aktif) {
          setLoading(false);
        }
      }
    }
    ambilAwal();
    return () => {
      aktif = false;
    };
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    setPesanSukses('');

    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          judul,
          kategori,
          tanggal,
          lokasi,
          kuota: Number(kuota),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal menambahkan event.');
        return;
      }

      setJudul('');
      setLokasi('');
      setKuota('');
      setPesanSukses(json.pesan || 'Event berhasil ditambahkan.');
      await muatEvent(cari, filterKategori);
    } catch {
      setPesanError('Terjadi kesalahan jaringan saat menambah event.');
    }
  }

  async function handleToggleStatus(ev) {
    setPesanError('');
    setPesanSukses('');
    try {
      const res = await fetch(`/api/events/${ev.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dibuka: !ev.dibuka }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal mengubah status pendaftaran.');
        return;
      }
      setPesanSukses(`Status "${ev.judul}" berhasil diperbarui.`);
      await muatEvent(cari, filterKategori);
    } catch {
      setPesanError('Terjadi kesalahan jaringan saat mengubah status.');
    }
  }

  async function handleSimpanKuota(ev) {
    setPesanError('');
    setPesanSukses('');
    try {
      const res = await fetch(`/api/events/${ev.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kuota: Number(editKuota) }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal memperbarui kuota event.');
        return;
      }
      setEditId(null);
      setEditKuota('');
      setPesanSukses(`Kuota "${ev.judul}" diperbarui menjadi ${json.data.kuota} peserta.`);
      await muatEvent(cari, filterKategori);
    } catch {
      setPesanError('Terjadi kesalahan jaringan saat memperbarui kuota.');
    }
  }

  async function handleHapus(ev) {
    setPesanError('');
    setPesanSukses('');
    try {
      const res = await fetch(`/api/events/${ev.id}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal menghapus event.');
        return;
      }
      setPesanSukses(json.pesan || 'Event berhasil dihapus.');
      await muatEvent(cari, filterKategori);
    } catch {
      setPesanError('Terjadi kesalahan jaringan saat menghapus event.');
    }
  }

  const totalDibuka = daftarEvent.filter((ev) => ev.dibuka).length;

  return (
    <div className="space-y-6">
      {/* Ringkasan KPI */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Manajemen Daftar Event Kampus
          </h1>
          <p className="text-sm text-slate-600">
            Kelola seminar, workshop, lomba, dan agenda UKM melalui Route Handler{' '}
            <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">
              /api/events
            </code>
            .
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-slate-900">
              {daftarEvent.length}
            </div>
            <div className="text-[11px] font-semibold text-slate-500">
              TOTAL EVENT
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-emerald-800">
              {totalDibuka}
            </div>
            <div className="text-[11px] font-semibold text-emerald-700">
              DIBUKA
            </div>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-center shadow-sm">
            <div className="text-lg font-bold text-amber-800">
              {daftarEvent.length - totalDibuka}
            </div>
            <div className="text-[11px] font-semibold text-amber-700">
              DITUTUP
            </div>
          </div>
        </div>
      </div>

      {/* Form Tambah Event */}
      <form
        onSubmit={handleTambah}
        className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-sm font-bold text-slate-900">
          Tambah Event Kampus Baru (POST /api/events)
        </h2>
        <div className="grid gap-3 md:grid-cols-6">
          <input
            type="text"
            placeholder="Judul event (mis. Kuliah Umum Cloud)"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 md:col-span-2"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          >
            {KATEGORI_FORM.map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          <input
            type="text"
            placeholder="Lokasi (mis. Aula A)"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
          />
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Kuota"
              value={kuota}
              onChange={(e) => setKuota(e.target.value)}
              className="w-24 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900"
            />
            <button
              type="submit"
              className="flex-1 rounded-lg bg-indigo-700 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-800"
            >
              + Tambah
            </button>
          </div>
        </div>
      </form>

      {/* Pencarian & Filter Kategori */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari judul atau lokasi event..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
          />
          <button
            type="button"
            onClick={() => muatEvent(cari, filterKategori)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_FILTER.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => {
                setFilterKategori(kat);
                muatEvent(cari, kat);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                filterKategori === kat
                  ? 'border-indigo-700 bg-indigo-700 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
          {pesanError}
        </p>
      )}

      {pesanSukses && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-700">
          {pesanSukses}
        </p>
      )}

      {/* Daftar Kartu Event */}
      {loading ? (
        <p className="text-sm text-slate-500">
          Memuat daftar event dari /api/events...
        </p>
      ) : daftarEvent.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
          Tidak ada event kampus yang cocok dengan pencarian/filter.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarEvent.map((ev) => (
            <div
              key={ev.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-bold uppercase text-indigo-700">
                    {ev.kategori}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      ev.dibuka
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ev.dibuka ? 'Pendaftaran Dibuka' : 'Ditutup'}
                  </span>
                </div>

                <h3 className="mt-2 text-base font-bold text-slate-900">
                  {ev.judul}
                </h3>
                <div className="mt-2 space-y-1 text-xs text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-700">Tanggal:</span>{' '}
                    {ev.tanggal}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Lokasi:</span>{' '}
                    {ev.lokasi}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Kuota:</span>{' '}
                    {ev.kuota} peserta
                  </p>
                </div>

                {editId === ev.id && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 p-2.5">
                    <input
                      type="number"
                      value={editKuota}
                      onChange={(e) => setEditKuota(e.target.value)}
                      placeholder="Kuota baru"
                      className="w-28 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900"
                    />
                    <button
                      type="button"
                      onClick={() => handleSimpanKuota(ev)}
                      className="rounded bg-indigo-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-800"
                    >
                      Simpan
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditId(null);
                        setEditKuota('');
                      }}
                      className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                    >
                      Batal
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(ev)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {ev.dibuka ? 'Tutup (PATCH)' : 'Buka (PATCH)'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditId(ev.id);
                    setEditKuota(String(ev.kuota));
                  }}
                  className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  Edit Kuota (PATCH)
                </button>
                <button
                  type="button"
                  onClick={() => handleHapus(ev)}
                  className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
