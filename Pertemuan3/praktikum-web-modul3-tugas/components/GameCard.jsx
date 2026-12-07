import React from "react";
import Link from "next/link";
import Image from "next/image";
import { formatRupiah } from "@/data/games";
import styles from "./GameCard.module.css";

export default function GameCard({ game }) {
  return (
    <Link href={`/games/${game.id}`} className={styles.card}>
      <div className={styles.thumb}>
        <Image
          src={game.image}
          alt={game.title}
          width={600}
          height={338}
          sizes="(max-width: 768px) 100vw, 33vw"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      <div className={styles.body}>
        <div>
          <div className={styles.meta}>
            <span className={styles.genre}>{game.genre}</span>
            <span className={styles.rating}>★ {game.rating}</span>
          </div>
          <h3 className={styles.title}>{game.title}</h3>
          <p className={styles.desc}>{game.description}</p>
        </div>

        <div className={styles.footer}>
          <span className={styles.dev}>{game.developer}</span>
          <span className={styles.price}>{formatRupiah(game.price)}</span>
        </div>
      </div>
    </Link>
  );
}
