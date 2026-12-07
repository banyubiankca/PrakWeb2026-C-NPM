import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Pusat Bantuan — GameVault",
  description: "Pertanyaan yang sering diajukan dan kontak bantuan pengguna.",
};

export default function ContactPage() {
  const faqs = [
    {
      q: "Bagaimana cara membeli game di GameVault?",
      a: "Buka halaman katalog game, pilih game yang Anda inginkan, lalu klik tombol 'Beli Game Sekarang' pada halaman detail.",
    },
    {
      q: "Apakah game yang dibeli berlisensi resmi?",
      a: "Ya, seluruh game di platform GameVault terhubung dengan lisensi digital resmi seumur hidup.",
    },
    {
      q: "Bagaimana jika spesifikasi komputer kurang memenuhi syarat?",
      a: "Setiap halaman game memuat tabel spesifikasi minimum (prosesor, RAM, kartu grafis) agar Anda dapat memeriksa kecocokan sebelum membeli.",
    },
    {
      q: "Apakah ada fitur wishlist?",
      a: "Tersedia! Anda dapat menandai game favorit dengan menekan tombol '+ Tambah ke Wishlist' di halaman detail game.",
    },
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "16px" }}>
        <h1 style={{ fontSize: "clamp(22px, 4vw, 30px)", fontWeight: 800, color: "var(--text)" }}>
          Pusat Bantuan &amp; Pertanyaan Umum
        </h1>
        <p style={{ fontSize: "12px", color: "var(--muted-light)", marginTop: "4px" }}>
          Panduan ringkas penggunaan dan informasi pembelian game di GameVault.
        </p>
      </div>

      {/* FAQ */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text)" }}>
          FAQ (Frequently Asked Questions)
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: "var(--surface)",
                padding: "20px",
                borderRadius: "var(--radius)",
                border: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <h3 style={{ fontSize: "14px", fontWeight: 700, color: "var(--text)" }}>{faq.q}</h3>
              <p style={{ fontSize: "12px", color: "var(--muted-light)", lineHeight: 1.6 }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div
        style={{
          backgroundColor: "var(--surface)",
          padding: "24px",
          borderRadius: "var(--radius)",
          border: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text)" }}>
          Kontak Bantuan &amp; Dukungan
        </h2>
        <p style={{ fontSize: "12px", color: "var(--muted-light)", lineHeight: 1.6 }}>
          Jika ada kendala teknis atau pertanyaan seputar tugas praktikum, silakan kunjungi repositori GitHub atau hubungi mahasiswa:
        </p>
        <div style={{ fontSize: "12px", color: "#d4d4d8", display: "flex", flexDirection: "column", gap: "4px" }}>
          <div>• Pengembang: <strong>Rafli Tya Rahman (Raflitya)</strong></div>
          <div>• NIM: <strong>243040095</strong> (Kelas C)</div>
          <div>
            • Repositori:{" "}
            <a
              href="https://github.com/raflitya/PrakWeb2026_C_243040095"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text)", textDecoration: "underline" }}
            >
              GitHub PrakWeb2026_C_243040095
            </a>
          </div>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <Link
          href="/games"
          style={{
            display: "inline-block",
            fontSize: "12px",
            fontWeight: 700,
            backgroundColor: "var(--accent)",
            color: "#000",
            padding: "10px 24px",
            borderRadius: "var(--radius)",
            textDecoration: "none",
          }}
        >
          Kembali ke Katalog Game →
        </Link>
      </div>
    </div>
  );
}
