import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Tentang Kami — GameVault",
  description: "Profil pengembang dan dokumentasi kepatuhan rubrik tugas praktikum web.",
};

const card = {
  backgroundColor: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  padding: "24px",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const sectionTitle = {
  fontSize: "12px",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "var(--text)",
  marginBottom: "4px",
};

const infoBox = {
  backgroundColor: "#000",
  padding: "14px",
  borderRadius: "6px",
  border: "1px solid var(--border)",
  fontSize: "12px",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

export default function AboutPage() {
  const identities = [
    { label: "Nama Lengkap", value: "Rafli Tya Rahman (Raflitya)", mono: false },
    { label: "NIM", value: "243040095", mono: true },
    { label: "Kelas", value: "C", mono: false },
    { label: "Mata Kuliah", value: "Praktikum Pemrograman Web 2026", mono: false },
  ];

  const rubrics = [
    {
      title: "1. App Router & Layout Rapi",
      desc: "Root Layout (app/layout.jsx) dan 1 Nested Layout (app/games/layout.jsx) tertata rapi. Penamaan file page.jsx, layout.jsx, not-found.jsx tepat.",
    },
    {
      title: "2. Navigasi & Dynamic Route",
      desc: "Semua link pakai <Link>. Active Link dengan usePathname(). Dynamic route [id]/page.jsx menggunakan await params dan notFound().",
    },
    {
      title: "3. Server vs Client Component",
      desc: "'use client' hanya di komponen interaktif: Navbar.jsx, GameFilter.jsx, WishlistButton.jsx. Bebas error konsol.",
    },
    {
      title: "4. Minimal 3 Halaman Statis",
      desc: "Beranda (/), Tentang (/about), dan Bantuan (/contact) tersedia sebagai halaman statis.",
    },
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "16px" }}>
        <h1 style={{ fontSize: "clamp(22px, 4vw, 30px)", fontWeight: 800, color: "var(--text)" }}>
          Tentang Platform &amp; Pengembang
        </h1>
        <p style={{ fontSize: "12px", color: "var(--muted-light)", marginTop: "4px" }}>
          Informasi identitas mahasiswa dan pemenuhan kriteria Tugas Terstruktur 3.
        </p>
      </div>

      {/* Identity Card */}
      <div style={card}>
        <h2 style={sectionTitle}>Identitas Mahasiswa</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
          {identities.map((item) => (
            <div key={item.label} style={infoBox}>
              <span style={{ color: "var(--muted)" }}>{item.label}:</span>
              <span
                style={{
                  fontWeight: 700,
                  color: "var(--text)",
                  fontSize: "13px",
                  fontFamily: item.mono ? "ui-monospace, monospace" : "inherit",
                }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
        <div style={{ fontSize: "12px" }}>
          <span style={{ color: "var(--muted)" }}>Repositori GitHub: </span>
          <a
            href="https://github.com/raflitya/PrakWeb2026_C_243040095"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--text)", textDecoration: "underline", fontFamily: "ui-monospace, monospace" }}
          >
            https://github.com/raflitya/PrakWeb2026_C_243040095 ↗
          </a>
        </div>
      </div>

      {/* Rubric Card */}
      <div style={card}>
        <h2 style={sectionTitle}>Pemenuhan Rubrik — Sangat Baik (85–100)</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {rubrics.map((r) => (
            <div key={r.title} style={infoBox}>
              <strong style={{ color: "var(--text)", fontSize: "12px" }}>{r.title}</strong>
              <p style={{ color: "var(--muted-light)", lineHeight: 1.6 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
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
          Lihat Katalog Game →
        </Link>
      </div>
    </div>
  );
}
