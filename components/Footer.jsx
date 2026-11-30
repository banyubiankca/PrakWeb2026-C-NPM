import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <div className={styles.brandName}>GAMEVAULT — KATALOG GAME DIGITAL</div>
          <p className={styles.meta}>
            Dibuat oleh:{" "}
            <span className={styles.metaHighlight}>Rafli Tya Rahman (243040095)</span> — Kelas C
          </p>
          <p className={styles.meta}>Tugas Terstruktur 3 • Praktikum Pemrograman Web 2026</p>
        </div>

        <div className={styles.links}>
          <Link href="/" className={styles.link}>Beranda</Link>
          <Link href="/games" className={styles.link}>Katalog</Link>
          <Link href="/about" className={styles.link}>Tentang</Link>
          <Link href="/contact" className={styles.link}>Bantuan</Link>
          <a
            href="https://github.com/raflitya/PrakWeb2026_C_243040095"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkGh}
          >
            GitHub ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
