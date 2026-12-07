import { NextResponse } from 'next/server';
import { getSemuaEvent, setSemuaEvent } from '@/lib/eventStore';

const KATEGORI_VALID = ['Seminar', 'Workshop', 'Lomba', 'UKM'];

function cariEventById(id) {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }
  return getSemuaEvent().find((ev) => ev.id === numericId) || null;
}

// GET /api/events/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const event = cariEventById(id);

  if (!event) {
    return NextResponse.json(
      { pesan: `Event dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: event }, { status: 200 });
}

// PATCH /api/events/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const event = cariEventById(id);

  if (!event) {
    return NextResponse.json(
      { pesan: `Event dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    let adaPerubahan = false;

    if (body.dibuka !== undefined) {
      if (typeof body.dibuka !== 'boolean') {
        return NextResponse.json(
          { pesan: 'Field dibuka harus bernilai boolean (true/false).' },
          { status: 400 }
        );
      }
      event.dibuka = body.dibuka;
      adaPerubahan = true;
    }

    if (body.kuota !== undefined) {
      const kuotaBaru = Number(body.kuota);
      if (!Number.isFinite(kuotaBaru) || kuotaBaru <= 0) {
        return NextResponse.json(
          { pesan: 'Kuota peserta harus berupa angka lebih dari 0.' },
          { status: 400 }
        );
      }
      event.kuota = Math.floor(kuotaBaru);
      adaPerubahan = true;
    }

    if (body.judul !== undefined) {
      if (typeof body.judul !== 'string' || !body.judul.trim()) {
        return NextResponse.json(
          { pesan: 'Judul event tidak boleh kosong.' },
          { status: 400 }
        );
      }
      event.judul = body.judul.trim();
      adaPerubahan = true;
    }

    if (body.lokasi !== undefined) {
      if (typeof body.lokasi !== 'string' || !body.lokasi.trim()) {
        return NextResponse.json(
          { pesan: 'Lokasi event tidak boleh kosong.' },
          { status: 400 }
        );
      }
      event.lokasi = body.lokasi.trim();
      adaPerubahan = true;
    }

    if (body.tanggal !== undefined) {
      if (typeof body.tanggal !== 'string' || !body.tanggal.trim()) {
        return NextResponse.json(
          { pesan: 'Tanggal event tidak boleh kosong.' },
          { status: 400 }
        );
      }
      event.tanggal = body.tanggal.trim();
      adaPerubahan = true;
    }

    if (body.kategori !== undefined) {
      if (
        typeof body.kategori !== 'string' ||
        !KATEGORI_VALID.includes(body.kategori.trim())
      ) {
        return NextResponse.json(
          {
            pesan: `Kategori tidak valid. Pilih salah satu: ${KATEGORI_VALID.join(', ')}.`,
          },
          { status: 400 }
        );
      }
      event.kategori = body.kategori.trim();
      adaPerubahan = true;
    }

    if (!adaPerubahan) {
      return NextResponse.json(
        { pesan: 'Sertakan minimal satu field yang ingin diperbarui.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { pesan: 'Data event berhasil diperbarui.', data: event },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/events/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const event = cariEventById(id);

  if (!event) {
    return NextResponse.json(
      { pesan: `Event dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  const daftarEvent = getSemuaEvent();
  setSemuaEvent(daftarEvent.filter((ev) => ev.id !== event.id));

  return NextResponse.json(
    { pesan: `Event dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
