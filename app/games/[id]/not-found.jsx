import React from "react";
import Link from "next/link";

export default function GameNotFound() {
  return (
    <div
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        padding: "40px 24px",
        textAlign: "center",
        maxWidth: "480px",
        margin: "32px auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
      }}
    >
      <div style={{ fontSize: "40px", fontWeight: 900, color: "var(--muted)" }}>404</div>
      <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--text)" }}>Game Tidak Ditemukan</h2>
      <p style={{ fontSize: "12px", color: "var(--muted-light)" }}>
        ID game yang Anda tuju tidak tercatat di basis data GameVault.
      </p>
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
        Kembali ke Katalog Game →
      </Link>
    </div>
  );
}
