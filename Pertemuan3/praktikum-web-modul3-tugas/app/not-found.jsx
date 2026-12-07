import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: "16px",
      }}
    >
      <div style={{ fontSize: "56px", fontWeight: 900, color: "var(--muted)" }}>404</div>
      <h1 style={{ fontSize: "24px", fontWeight: 700, color: "var(--text)" }}>
        Halaman Tidak Ditemukan
      </h1>
      <p style={{ fontSize: "12px", color: "var(--muted-light)", maxWidth: "340px" }}>
        Halaman atau game yang Anda cari tidak tersedia di direktori kami.
      </p>
      <div style={{ display: "flex", gap: "12px", paddingTop: "8px" }}>
        <Link
          href="/games"
          style={{
            fontSize: "12px",
            fontWeight: 700,
            backgroundColor: "var(--accent)",
            color: "#000",
            padding: "10px 20px",
            borderRadius: "var(--radius)",
            textDecoration: "none",
          }}
        >
          Lihat Katalog Game
        </Link>
        <Link
          href="/"
          style={{
            fontSize: "12px",
            fontWeight: 700,
            backgroundColor: "var(--surface)",
            border: "1px solid var(--border)",
            color: "var(--text)",
            padding: "10px 20px",
            borderRadius: "var(--radius)",
            textDecoration: "none",
          }}
        >
          Ke Beranda
        </Link>
      </div>
    </div>
  );
}
