import { Package, Boxes, AlertTriangle } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import PageTitle from "./components/PageTitle";
import Toolbar from "./components/Toolbar";
import SearchBar from "./components/SearchBar";
import ProductCard from "./components/ProductCard";
import styles from "./App.module.css";

const products = [
  { id: 1, name: "Tシャツ", price: 2980, stock: 12, category: "アパレル" },
  { id: 2, name: "マグカップ", price: 1200, stock: 0, category: "雑貨" },
  { id: 3, name: "ステッカー", price: 400, stock: 88, category: "雑貨" },
  { id: 4, name: "パーカー", price: 4980, stock: 3, category: "アパレル" },
  { id: 5, name: "キャップ", price: 2200, stock: 20, category: "アパレル" },
  { id: 6, name: "トートバッグ", price: 1800, stock: 0, category: "雑貨" },
  { id: 7, name: "タンブラー", price: 1500, stock: 45, category: "雑貨" },
  { id: 8, name: "キーホルダー", price: 600, stock: 2, category: "雑貨" },
  { id: 9, name: "ノート", price: 350, stock: 150, category: "文具" },
  { id: 10, name: "ボールペン", price: 200, stock: 4, category: "文具" },
  { id: 11, name: "ポスター", price: 800, stock: 0, category: "アート" },
  { id: 12, name: "バッジ", price: 300, stock: 60, category: "雑貨" },
];

function App() {
  const total = products.length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const outOfStock = products.filter((p) => p.stock === 0).length;

  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.main}>
        <Header />

        <div className={styles.stats}>
          <StatCard label="商品点数" value={total} icon={<Package size={22} />} />
          <StatCard label="合計在庫" value={totalStock} icon={<Boxes size={22} />} />
          <StatCard label="在庫切れ" value={outOfStock} icon={<AlertTriangle size={22} />} />
        </div>

        <PageTitle title="商品一覧" count={total} />

        <Toolbar>
          <SearchBar placeholder="商品を検索…" />
        </Toolbar>

        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              stock={product.stock}
              category={product.category}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
