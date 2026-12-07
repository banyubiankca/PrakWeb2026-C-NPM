"use client";

import React, { useState, useMemo } from "react";
import GameCard from "./GameCard";
import styles from "./GameFilter.module.css";

export default function GameFilter({ initialGames }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = ["Semua", "RPG", "Action", "Souls-like", "Shooter", "Open World"];

  const filteredGames = useMemo(() => {
    return initialGames.filter((game) => {
      const matchSearch =
        game.title.toLowerCase().includes(search.toLowerCase()) ||
        game.developer.toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        selectedCategory === "Semua" ||
        game.genre.toLowerCase().includes(selectedCategory.toLowerCase());

      return matchSearch && matchCategory;
    });
  }, [initialGames, search, selectedCategory]);

  return (
    <div className={styles.wrap}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.searchWrap}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari judul game atau developer..."
            className={styles.searchInput}
          />
          {search && (
            <button onClick={() => setSearch("")} className={styles.clearBtn}>
              ✕
            </button>
          )}
        </div>

        <div className={styles.pills}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat
                  ? `${styles.pill} ${styles.pillActive}`
                  : styles.pill
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <p className={styles.status}>
        Menampilkan{" "}
        <strong className={styles.statusCount}>{filteredGames.length}</strong>{" "}
        dari {initialGames.length} game
      </p>

      {/* Grid */}
      {filteredGames.length > 0 ? (
        <div className={styles.grid}>
          {filteredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h3 className={styles.emptyTitle}>Game tidak ditemukan</h3>
          <p className={styles.emptyText}>
            Coba ubah kata kunci atau reset filter kategori.
          </p>
          <button
            className={styles.resetBtn}
            onClick={() => { setSearch(""); setSelectedCategory("Semua"); }}
          >
            Reset Filter
          </button>
        </div>
      )}
    </div>
  );
}
