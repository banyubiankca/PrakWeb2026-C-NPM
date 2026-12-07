const dataAwal = [
  {
    id: 1,
    judul: 'Seminar AI & Masa Depan Karir IT',
    kategori: 'Seminar',
    tanggal: '2026-12-18',
    lokasi: 'Aula Fakultas Teknik',
    kuota: 150,
    dibuka: true,
  },
  {
    id: 2,
    judul: 'Workshop Next.js 16 & REST API',
    kategori: 'Workshop',
    tanggal: '2026-12-20',
    lokasi: 'Lab Komputer Terpadu 2',
    kuota: 45,
    dibuka: true,
  },
  {
    id: 3,
    judul: 'Hackathon Inovasi Kampus 2026',
    kategori: 'Lomba',
    tanggal: '2026-12-27',
    lokasi: 'Gedung Student Center',
    kuota: 80,
    dibuka: false,
  },
  {
    id: 4,
    judul: 'Open Recruitment UKM Robotika',
    kategori: 'UKM',
    tanggal: '2027-01-05',
    lokasi: 'Sekretariat UKM Lantai 2',
    kuota: 60,
    dibuka: true,
  },
];

if (!globalThis.daftarEventStore) {
  globalThis.daftarEventStore = dataAwal.map((item) => ({ ...item }));
}

export function getSemuaEvent() {
  return globalThis.daftarEventStore;
}

export function setSemuaEvent(daftarBaru) {
  globalThis.daftarEventStore = daftarBaru;
}
