import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'EventKampus — Tugas Modul 4 Praktikum Web',
  description:
    'Manajemen Daftar Event Kampus dengan Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
            <Link href="/" className="text-lg font-bold text-indigo-700">
              EventKampus
            </Link>
            <div className="flex flex-wrap gap-6 text-sm font-semibold text-slate-700">
              <Link href="/" className="hover:text-indigo-700">
                Daftar Event
              </Link>
              <Link href="/referensi" className="hover:text-indigo-700">
                Referensi Topik (API Publik)
              </Link>
              <Link
                href="/api/events"
                target="_blank"
                className="hover:text-indigo-700"
              >
                JSON API
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-6 py-7">{children}</main>
      </body>
    </html>
  );
}
