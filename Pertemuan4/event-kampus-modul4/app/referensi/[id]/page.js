import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function DetailReferensiPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/posts/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Gagal mengambil detail topik dari API publik DummyJSON.');
  }

  const topik = await res.json();

  return (
    <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          Referensi Topik #{topik.id}
        </span>
        <Link
          href="/referensi"
          className="text-sm font-semibold text-indigo-700 underline hover:text-indigo-900"
        >
          ← Kembali ke Daftar Referensi
        </Link>
      </div>

      <div className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">{topik.title}</h1>
        <p className="leading-relaxed text-slate-700">{topik.body}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(topik.tags || []).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-3">
        <div>
          <div className="text-xs font-semibold text-slate-500">TAYANGAN</div>
          <div className="font-bold text-slate-900">{topik.views}</div>
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-500">SUKA</div>
          <div className="font-bold text-emerald-700">
            {topik.reactions?.likes ?? 0}
          </div>
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-500">TIDAK SUKA</div>
          <div className="font-bold text-rose-700">
            {topik.reactions?.dislikes ?? 0}
          </div>
        </div>
      </div>
    </article>
  );
}
