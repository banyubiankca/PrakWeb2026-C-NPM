
import { useState, useEffect } from 'react';
import './App.css';

import Kartu from './kartu.jsx';
import Penghitung from './penghitung.jsx';
import FormTugas from './FormTugas.jsx';
import ItemTugas from './ItemTugas.jsx';

import FormTransaksi from './FormTransaksi.jsx';
import ItemTransaksi from './ItemTransaksi.jsx';
import RingkasanKeuangan from './RingkasanKeuangan.jsx';

function App() {
  // STATE DAFTAR TUGAS
  const [daftarTugas, setDaftarTugas] = useState([
    { id: 1, judul: 'Install Node.js dan Vite', selesai: true },
    { id: 2, judul: 'Pelajari useState', selesai: false },
  ]);

  const [filter, setFilter] = useState('semua');

  // MENAMBAHKAN TUGAS
  const tambahTugas = (judul) => {
    const tugasBaru = {
      id: Date.now(),
      judul: judul,
      selesai: false
    };

    setDaftarTugas([...daftarTugas, tugasBaru]);
  };

  // MENGUBAH STATUS TUGAS
  const ubahStatus = (id) => {
    const daftarBaru = daftarTugas.map((tugas) => {
      if (tugas.id === id) {
        return { ...tugas, selesai: !tugas.selesai };
      }
      return tugas;
    });

    setDaftarTugas(daftarBaru);
  };

  // MENGHAPUS SATU TUGAS
  const hapusTugas = (id) => {
    setDaftarTugas(
      daftarTugas.filter((tugas) => tugas.id !== id)
    );
  };

  // MENGHAPUS SEMUA TUGAS SELESAI
  const hapusSemuaSelesai = () => {
    setDaftarTugas(
      daftarTugas.filter((tugas) => !tugas.selesai)
    );
  };

  // MENGHITUNG TUGAS SELESAI
  const jumlahSelesai = daftarTugas.filter(
    (tugas) => tugas.selesai
  ).length;

  // FILTER TUGAS SEBELUM MAP
  const tugasDitampilkan = daftarTugas.filter((tugas) => {
    if (filter === 'belum') return !tugas.selesai;
    if (filter === 'selesai') return tugas.selesai;
    return true;
  });

  // STATE CATATAN KEUANGAN
  const [transaksi, setTransaksi] = useState(() => {
    const dataTersimpan = localStorage.getItem('catatanKeuangan');
    return dataTersimpan ? JSON.parse(dataTersimpan) : [];
  });

  // MENYIMPAN TRANSAKSI KE LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem(
      'catatanKeuangan',
      JSON.stringify(transaksi)
    );
  }, [transaksi]);

  // MENAMBAHKAN TRANSAKSI
  const tambahTransaksi = (data) => {
    const transaksiBaru = {
      ...data,
      id: Date.now()
    };

    setTransaksi([...transaksi, transaksiBaru]);
  };

  // MENGHAPUS TRANSAKSI
  const hapusTransaksi = (id) => {
    setTransaksi(
      transaksi.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="wadah">

      <h1 className="judul">Daftar Tugas Praktikum</h1>
      <p className="subjudul">
        Laboratorium Informatika - Modul 2: React Lanjutan
      </p>

      {/* PENGHITUNG KLIK LAMA */}
      <Penghitung />

      {/* FORM TAMBAH TUGAS LAMA */}
      <Kartu judul="Tambah Tugas Baru">
        <FormTugas onTambah={tambahTugas} />
      </Kartu>

      {/* DAFTAR TUGAS */}
      <Kartu judul="Daftar Tugas">

        <p className="ringkasan">
          {jumlahSelesai} dari {daftarTugas.length} tugas selesai
        </p>

        {/* TOMBOL FILTER */}
        <div className="filter">
          <button
            className={filter === 'semua' ? 'aktif' : ''}
            onClick={() => setFilter('semua')}
          >
            Semua
          </button>

          <button
            className={filter === 'belum' ? 'aktif' : ''}
            onClick={() => setFilter('belum')}
          >
            Belum Selesai
          </button>

          <button
            className={filter === 'selesai' ? 'aktif' : ''}
            onClick={() => setFilter('selesai')}
          >
            Selesai
          </button>
        </div>

        {/* TOMBOL HAPUS SEMUA YANG SELESAI */}
        {jumlahSelesai > 0 && (
          <button
            className="hapus-semua"
            onClick={hapusSemuaSelesai}
          >
            Hapus Semua yang Selesai
          </button>
        )}

        {/* MENAMPILKAN TUGAS */}
        {tugasDitampilkan.length === 0 ? (
          <p className="kosong">
            Tidak ada tugas yang ditampilkan.
          </p>
        ) : (
          <ul className="daftar">
            {tugasDitampilkan.map((tugas) => (
              <ItemTugas
                key={tugas.id}
                tugas={tugas}
                onUbahStatus={ubahStatus}
                onHapus={hapusTugas}
              />
            ))}
          </ul>
        )}

      </Kartu>

      {/* BAGIAN BARU: CATATAN KEUANGAN MINI */}
      <Kartu judul="Catatan Keuangan Mini">

        <RingkasanKeuangan transaksi={transaksi} />

        <FormTransaksi onTambah={tambahTransaksi} />

        <h3 className="judul-transaksi">Daftar Transaksi</h3>

        {transaksi.length === 0 ? (
          <p className="kosong">
            Belum ada transaksi.
          </p>
        ) : (
          <div className="daftar-transaksi">
            {transaksi.map((item) => (
              <ItemTransaksi
                key={item.id}
                transaksi={item}
                onHapus={hapusTransaksi}
              />
            ))}
          </div>
        )}

      </Kartu>

    </div>
  );
}

export default App;
