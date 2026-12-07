import Link from 'next/link';

export default async function HalamanReferensi() {
  const res = await fetch('https://dummyjson.com/posts?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil referensi topik dari API publik DummyJSON.');
  }

  const hasil = await res.json();
  const daftarTopik = hasil.posts || [];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Referensi Topik Seminar & Diskusi (API Publik)
          </h1>
          <p className="text-sm text-slate-600">
            Data diambil langsung di Server Component dari{' '}
            <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">
              dummyjson.com/posts
            </code>
            .
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-semibold text-indigo-700 underline hover:text-indigo-900"
        >
          Kembali ke Daftar Event
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarTopik.map((topik) => (
          <article
            key={topik.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>TOPIK #{topik.id}</span>
                <span>{topik.views} tayangan</span>
              </div>
              <h2 className="mt-1.5 text-base font-bold text-slate-900">
                {topik.title}
              </h2>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600">
                {topik.body}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(topik.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <span className="font-semibold text-slate-600">
                Dukungan: {topik.reactions?.likes ?? 0} suka
              </span>
              <Link
                href={`/referensi/${topik.id}`}
                className="font-semibold text-indigo-700 hover:underline"
              >
                Lihat Detail Topik →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
