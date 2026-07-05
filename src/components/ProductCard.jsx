import React from "react";
// moduleと記載したcssは使いたい部品で、読み込む必要があります！必ずです！😊
import styles from "./ProductCard.module.css";
import { Package, Pencil, CircleSlash, Star } from "lucide-react";

function ProductCard({ name, price, stock }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.name}><Package size={18} /> {name}</h2>
      <p className={styles.price}>¥{price}</p>
      {stock === 0 ? (
        <p className={styles.stock}> <CircleSlash size={14} /> 在庫切れ</p>
      ) : (
        <p className={styles.stock}><Star size={16} color="#dfd811" strokeWidth={1.25} /> 在庫 {stock}</p>
      )}
      <button className={styles.button}><Pencil size={14} /> 編集</button>
    </div>
  );
}

export default ProductCard;


