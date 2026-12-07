
function RingkasanKeuangan({ transaksi }) {

    const totalPemasukan = transaksi
        .filter((item) => item.jenis === 'Pemasukan')
        .reduce((total, item) => total + item.nominal, 0);

    const totalPengeluaran = transaksi
        .filter((item) => item.jenis === 'Pengeluaran')
        .reduce((total, item) => total + item.nominal, 0);

    const saldo = totalPemasukan - totalPengeluaran;

    return (
        <div className="ringkasan-keuangan">

            <div className="kotak-keuangan">
                <h4>Total Pemasukan</h4>
                <p className="hijau">
                    Rp {totalPemasukan.toLocaleString('id-ID')}
                </p>
            </div>

            <div className="kotak-keuangan">
                <h4>Total Pengeluaran</h4>
                <p className="merah">
                    Rp {totalPengeluaran.toLocaleString('id-ID')}
                </p>
            </div>

            <div className="kotak-keuangan">
                <h4>Total Saldo</h4>
                <p>
                    Rp {saldo.toLocaleString('id-ID')}
                </p>
            </div>

        </div>
    );
}

export default RingkasanKeuangan;
