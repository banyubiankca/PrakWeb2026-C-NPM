"use client";

import React, { useState } from "react";
import styles from "./WishlistButton.module.css";

export default function WishlistButton({ gameTitle }) {
  const [inWishlist, setInWishlist] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);

  const handleToggle = () => {
    setInWishlist(!inWishlist);
    setAlertVisible(true);
    setTimeout(() => setAlertVisible(false), 2500);
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.btnRow}>
        <button
          onClick={handleToggle}
          className={
            inWishlist
              ? `${styles.btnWishlist} ${styles.btnWishlistActive}`
              : styles.btnWishlist
          }
        >
          {inWishlist ? "✓ Tersimpan di Wishlist" : "+ Tambah ke Wishlist"}
        </button>

        <button
          onClick={() => alert(`Pembelian game "${gameTitle}" berhasil diproses!`)}
          className={styles.btnBuy}
        >
          Beli Game Sekarang
        </button>
      </div>

      {alertVisible && (
        <div className={styles.alert}>
          {inWishlist
            ? `Game "${gameTitle}" berhasil ditambahkan ke daftar keinginan.`
            : `Game "${gameTitle}" dihapus dari daftar keinginan.`}
        </div>
      )}
    </div>
  );
}
