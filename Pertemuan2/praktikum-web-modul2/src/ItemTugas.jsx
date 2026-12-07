function ItemTugas({ tugas, onUbahStatus, onHapus }) {
  return (
    <li className={`item ${tugas.selesai ? 'selesai' : ''}`}>
      <label style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
        <input
          type="checkbox"
          checked={tugas.selesai}
          onChange={() => onUbahStatus(tugas.id)}
        />
        <span>{tugas.judul}</span>
      </label>
      <button
        type="button"
        className="tombol tombol-merah tombol-kecil"
        onClick={() => onHapus(tugas.id)}
      >
        Hapus
      </button>
    </li>
  );
}

export default ItemTugas;
