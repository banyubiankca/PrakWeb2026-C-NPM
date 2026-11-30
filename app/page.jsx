import React from "react";
import Link from "next/link";
import { getAllGames } from "@/data/games";
import GameCard from "@/components/GameCard";
import styles from "./page.module.css";

export default function HomePage() {
  const allGames = getAllGames();
  const featuredGames = allGames.slice(0, 3);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <span className={styles.heroBadge}>
          Praktikum Pemrograman Web 2026 — Modul 3
        </span>
        <h1 className={styles.heroTitle}>
          Katalog Game Digital Modern &amp; Sederhana
        </h1>
        <p className={styles.heroDesc}>
          Temukan game PC terbaik, bandingkan harga dan persyaratan sistem
          secara transparan dengan antarmuka monokrom yang elegan.
        </p>
        <div className={styles.heroBtns}>
          <Link href="/games" className={styles.btnPrimary}>
            Jelajahi Katalog Game →
          </Link>
          <Link href="/about" className={styles.btnSecondary}>
            Profil Pengembang
          </Link>
        </div>
      </section>

      {/* Featured Games */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <div>
            <h2 className={styles.sectionTitle}>Game Pilihan Unggulan</h2>
            <p className={styles.sectionSub}>Rekomendasi game terpopuler saat ini</p>
          </div>
          <Link href="/games" className={styles.seeAll}>
            Lihat Semua →
          </Link>
        </div>

        <div className={styles.grid3}>
          {featuredGames.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      {/* Feature Points */}
      <section className={styles.features}>
        <div className={styles.featureCard}>
          <div className={styles.featureNum}>01. Lisensi Asli</div>
          <p className={styles.featureDesc}>
            Semua lisensi game diperoleh langsung dari penerbit resmi untuk akun Anda.
          </p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureNum}>02. Detail Spesifikasi PC</div>
          <p className={styles.featureDesc}>
            Rincian prosesor, kartu grafis, dan RAM ditampilkan jelas di setiap halaman game.
          </p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureNum}>03. Cepat &amp; Ringan</div>
          <p className={styles.featureDesc}>
            Dibangun dengan Next.js 16 App Router dan Server Components untuk performa tinggi.
          </p>
        </div>
      </section>
    </div>
  );
}
