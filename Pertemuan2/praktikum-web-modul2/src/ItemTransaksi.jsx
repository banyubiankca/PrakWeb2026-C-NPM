
function ItemTransaksi({ transaksi, onHapus }) {
    const pemasukan = transaksi.jenis === 'Pemasukan';

    return (
        <div className="item-transaksi">

            <div className="info-transaksi">
                <strong>{transaksi.keterangan}</strong>
                <small>{transaksi.jenis}</small>
            </div>

            <span className={pemasukan ? 'hijau' : 'merah'}>
                {pemasukan ? '+' : '-'}
                Rp {transaksi.nominal.toLocaleString('id-ID')}
            </span>

            <button
                className="btn-hapus-transaksi"
                onClick={() => onHapus(transaksi.id)}
            >
                Hapus
            </button>

        </div>
    );
}

export default ItemTransaksi;
