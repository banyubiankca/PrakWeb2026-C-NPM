import { NextResponse } from 'next/server';
import { getSemuaEvent } from '@/lib/eventStore';

const KATEGORI_VALID = ['Seminar', 'Workshop', 'Lomba', 'UKM'];

// GET /api/events, /api/events?cari=workshop, atau /api/events?kategori=Seminar
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaEvent();

  if (kataKunci) {
    hasil = hasil.filter(
      (ev) =>
        ev.judul.toLowerCase().includes(kataKunci) ||
        ev.lokasi.toLowerCase().includes(kataKunci)
    );
  }

  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter(
      (ev) => ev.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 }
  );
}

// POST /api/events untuk menambah event kampus baru
export async function POST(request) {
  try {
    const body = await request.json();
    const judul = typeof body.judul === 'string' ? body.judul.trim() : '';
    const kategori =
      typeof body.kategori === 'string' && body.kategori.trim()
        ? body.kategori.trim()
        : 'Seminar';
    const tanggal =
      typeof body.tanggal === 'string' ? body.tanggal.trim() : '';
    const lokasi = typeof body.lokasi === 'string' ? body.lokasi.trim() : '';
    const kuota = Number(body.kuota);

    if (!judul || !tanggal || !lokasi) {
      return NextResponse.json(
        { pesan: 'Judul, tanggal, dan lokasi event wajib diisi.' },
        { status: 400 }
      );
    }

    if (!KATEGORI_VALID.includes(kategori)) {
      return NextResponse.json(
        {
          pesan: `Kategori tidak valid. Pilih salah satu: ${KATEGORI_VALID.join(', ')}.`,
        },
        { status: 400 }
      );
    }

    if (!Number.isFinite(kuota) || kuota <= 0) {
      return NextResponse.json(
        { pesan: 'Kuota peserta harus berupa angka lebih dari 0.' },
        { status: 400 }
      );
    }

    const daftarEvent = getSemuaEvent();
    const idBaru =
      daftarEvent.length > 0
        ? Math.max(...daftarEvent.map((ev) => ev.id)) + 1
        : 1;

    const eventBaru = {
      id: idBaru,
      judul,
      kategori,
      tanggal,
      lokasi,
      kuota: Math.floor(kuota),
      dibuka: typeof body.dibuka === 'boolean' ? body.dibuka : true,
    };

    daftarEvent.push(eventBaru);

    return NextResponse.json(
      { pesan: 'Event kampus berhasil ditambahkan.', data: eventBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}
