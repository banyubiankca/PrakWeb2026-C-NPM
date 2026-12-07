import React from "react";
import { getAllGames } from "@/data/games";
import GameFilter from "@/components/GameFilter";

export default function GamesPage() {
  const games = getAllGames();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "16px" }}>
        <h1 style={{ fontSize: "22px", fontWeight: 700, color: "var(--text)" }}>
          Eksplorasi Katalog Game
        </h1>
        <p style={{ fontSize: "12px", color: "var(--muted-light)", marginTop: "4px" }}>
          Gunakan kolom pencarian atau filter kategori untuk menemukan game yang Anda cari.
        </p>
      </div>

      <GameFilter initialGames={games} />
    </div>
  );
}
