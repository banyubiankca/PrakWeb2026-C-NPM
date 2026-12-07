import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "GameVault — Katalog & Jual Beli Game Digital",
  description:
    "Katalog game digital minimalis dengan informasi spesifikasi PC dan harga. Proyek Praktikum Pemrograman Web 2026 oleh Rafli Tya Rahman (243040095).",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main
          style={{
            flex: 1,
            width: "100%",
            maxWidth: "var(--max-w)",
            margin: "0 auto",
            padding: "32px 24px",
          }}
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
