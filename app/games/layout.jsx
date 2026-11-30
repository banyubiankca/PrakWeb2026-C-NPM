import React from "react";
import Link from "next/link";
import styles from "./layout.module.css";

export const metadata = {
  title: "Katalog Game — GameVault",
  description: "Daftar lengkap game PC dengan spesifikasi minimum dan harga resmi.",
};

export default function GamesNestedLayout({ children }) {
  return (
    <div className={styles.wrap}>
      {/* Nested Layout Sub-Header */}
      <div className={styles.subHeader}>
        <div>
          <div>
            <span className={styles.subLabel}>Direktori Resmi</span>
            <span className={styles.subBadge}>Katalog</span>
          </div>
          <h2 className={styles.subTitle}>Daftar Game Digital PC</h2>
        </div>

        {/* Sub-navigation */}
        <nav className={styles.subNav}>
          <Link href="/games" className={`${styles.subNavLink} ${styles.subNavActive}`}>
            Semua Game
          </Link>
          <Link href="/about" className={`${styles.subNavLink} ${styles.subNavDefault}`}>
            Tentang Pengembang
          </Link>
          <Link href="/contact" className={`${styles.subNavLink} ${styles.subNavDefault}`}>
            Bantuan
          </Link>
        </nav>
      </div>

      <div>{children}</div>
    </div>
  );
}
