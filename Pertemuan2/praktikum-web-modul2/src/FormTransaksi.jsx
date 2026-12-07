
import { useState } from 'react';

function FormTransaksi({ onTambah }) {
    const [keterangan, setKeterangan] = useState('');
    const [nominal, setNominal] = useState('');
    const [jenis, setJenis] = useState('Pemasukan');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!keterangan.trim() || Number(nominal) <= 0) {
            alert('Isi keterangan dan nominal dengan benar!');
            return;
        }

        onTambah({
            keterangan,
            nominal: Number(nominal),
            jenis
        });

        setKeterangan('');
        setNominal('');
        setJenis('Pemasukan');
    };

    return (
        <form className="form-transaksi" onSubmit={handleSubmit}>
            <h3>Tambah Transaksi</h3>

            <label>Keterangan</label>
            <input
                type="text"
                placeholder="Contoh: Gaji bulanan"
                value={keterangan}
                onChange={(e) => setKeterangan(e.target.value)}
            />

            <label>Nominal (Rp)</label>
            <input
                type="number"
                min="1"
                placeholder="Masukkan nominal"
                value={nominal}
                onChange={(e) => setNominal(e.target.value)}
            />

            <label>Jenis Transaksi</label>
            <select
                value={jenis}
                onChange={(e) => setJenis(e.target.value)}
            >
                <option value="Pemasukan">Pemasukan</option>
                <option value="Pengeluaran">Pengeluaran</option>
            </select>

            <button type="submit" className="btn-simpan">
                Simpan Transaksi
            </button>
        </form>
    );
}

export default FormTransaksi;
