// @ts-ignore - CSS modules are handled by Next.js
import "./globals.css";

export const metadata = {
  title: "Inventaris Barang Lab",
  description: "CRUD Next.js + Prisma + Supabase",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
