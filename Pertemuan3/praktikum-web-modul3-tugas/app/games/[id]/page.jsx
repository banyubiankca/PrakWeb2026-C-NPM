import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getGameById, getAllGames, formatRupiah } from "@/data/games";
import WishlistButton from "@/components/WishlistButton";

export async function generateStaticParams() {
  const games = getAllGames();
  return games.map((game) => ({ id: game.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) return { title: "Game Tidak Ditemukan — GameVault" };
  return {
    title: `${game.title} — GameVault`,
    description: game.description,
  };
}

export default async function GameDetailPage({ params }) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();

  const specsEntries = [
    { label: "Sistem Operasi", value: game.minSpecs.os },
    { label: "Prosesor (CPU)", value: game.minSpecs.processor },
    { label: "Memori (RAM)", value: game.minSpecs.memory },
    { label: "Kartu Grafis (GPU)", value: game.minSpecs.graphics },
    { label: "Penyimpanan", value: game.minSpecs.storage },
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Breadcrumb */}
      <nav style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "var(--muted-light)" }}>
        <Link href="/" style={{ color: "var(--muted-light)", textDecoration: "none" }}>
          Beranda
        </Link>
        <span>/</span>
        <Link href="/games" style={{ color: "var(--muted-light)", textDecoration: "none" }}>
          Katalog Game
        </Link>
        <span>/</span>
        <span style={{ color: "var(--text)", fontWeight: 600 }}>{game.title}</span>
      </nav>

      {/* Title block */}
      <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "16px", display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "ui-monospace, monospace",
              fontSize: "11px",
              color: "var(--muted-light)",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "2px 10px",
              borderRadius: "4px",
            }}
          >
            {game.genre}
          </span>
          <span style={{ fontSize: "11px", color: "var(--muted-light)" }}>Rilis {game.releaseYear}</span>
          <span style={{ fontSize: "11px", color: "var(--muted-light)" }}>• Rating ★ {game.rating}</span>
        </div>
        <h1 style={{ fontSize: "clamp(24px, 5vw, 36px)", fontWeight: 900, color: "var(--text)" }}>
          {game.title}
        </h1>
        <p style={{ fontSize: "12px", color: "var(--muted-light)" }}>Pengembang: {game.developer}</p>
      </div>

      {/* Cover Image */}
      <div style={{ width: "100%", borderRadius: "var(--radius)", overflow: "hidden", border: "1px solid var(--border)", background: "var(--surface)" }}>
        <Image
          src={game.image}
          alt={game.title}
          width={800}
          height={450}
          priority
          sizes="(max-width: 1024px) 100vw, 800px"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>

      {/* Price + Actions */}
      <div
        style={{
          backgroundColor: "var(--surface)",
          padding: "24px",
          borderRadius: "var(--radius)",
          border: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
          <div>
            <span style={{ fontSize: "11px", color: "var(--muted-light)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
              Harga Lisensi Resmi:
            </span>
            <div style={{ fontSize: "26px", fontWeight: 900, color: "var(--text)", marginTop: "4px" }}>
              {formatRupiah(game.price)}
            </div>
          </div>
          <span style={{ fontSize: "11px", color: "var(--muted)" }}>ID: {game.id}</span>
        </div>
        <WishlistButton gameTitle={game.title} />
      </div>

      {/* Description */}
      <div style={{ backgroundColor: "var(--surface)", padding: "24px", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
        <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text)", marginBottom: "12px" }}>
          Deskripsi Game
        </h2>
        <p style={{ fontSize: "14px", color: "#d4d4d8", lineHeight: 1.7 }}>{game.description}</p>
      </div>

      {/* Minimum Specs */}
      <div style={{ backgroundColor: "var(--surface)", padding: "24px", borderRadius: "var(--radius)", border: "1px solid var(--border)" }}>
        <h2 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text)", marginBottom: "16px" }}>
          Persyaratan Sistem Minimum (PC)
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "12px" }}>
          {specsEntries.map((spec) => (
            <div
              key={spec.label}
              style={{
                padding: "12px",
                backgroundColor: "#000",
                borderRadius: "6px",
                border: "1px solid var(--border)",
                fontSize: "12px",
              }}
            >
              <span style={{ display: "block", color: "var(--muted)", marginBottom: "4px" }}>{spec.label}:</span>
              <span style={{ fontWeight: 600, color: "var(--text)" }}>{spec.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Back link */}
      <div>
        <Link href="/games" style={{ fontSize: "12px", fontWeight: 600, color: "var(--muted-light)", textDecoration: "underline" }}>
          ← Kembali ke Katalog Game
        </Link>
      </div>
    </div>
  );
}
