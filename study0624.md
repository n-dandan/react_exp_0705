# React 入門メモ (2024-06-24)

## 題材ファイル

- `src/App.jsx` — アプリ全体の親コンポーネント
- `src/components/ProductCard.jsx` — 商品カードの子コンポーネント

---

## 1. コンポーネントとは「部品」のこと

Reactでは、画面のパーツを **コンポーネント** という再利用可能な部品として作る。

`ProductCard.jsx` がその「部品」にあたる。

```
┌────────────────────┐
│   ProductCard      │  ← 1つの「商品カード」という部品
│  ┌──────────────┐  │
│  │ カレー        │  │
│  │ ¥800-        │  │
│  │ 在庫100個     │  │
│  └──────────────┘  │
└────────────────────┘
```

---

## 2. Props（プロップス）とは「部品に渡す情報」

部品の中に表示する内容を外から渡せるようにする仕組みが **Props**。

```jsx
// ProductCard.jsx
const ProductCard = ({productName, price, stock}) => {
  return (
    <div>
      <p>{productName}</p>
      <p>¥{price}-</p>
      <p>在庫{stock}個</p>
    </div>
  );
};
```

`{productName, price, stock}` の部分が「3つの情報を外から受け取ります」という宣言。

---

## 3. 親コンポーネントから部品を使う

`App.jsx`（親）が `ProductCard`（子）に値を渡して使う。

```jsx
// App.jsx
<ProductCard
  productName = "カレー"   // productName に "カレー" を渡す
  price      = "800"      // price に "800" を渡す
  stock      = "100"      // stock に "100" を渡す
/>
```

---

## 4. 同じ部品を何度でも再利用できる

`App.jsx` では `<ProductCard>` を3回使っている。

```
App.jsx（親）
 ├── <ProductCard productName="カレー"  price="800"  stock="100" />
 ├── <ProductCard productName="ラーメン" price="900"  stock="150" />
 └── <ProductCard productName="うどん"  price="400"  stock="200" />
```

商品が何百種類あっても `ProductCard` を1つ作るだけでよい。  
渡すデータ（Props）を変えるだけで表示内容が変わる。

---

## 5. データの流れ（まとめ）

```
App.jsx（親）                  ProductCard.jsx（子）
──────────────────             ──────────────────────
<ProductCard                   ({productName, price, stock})
  productName="カレー"   →       ↓
  price="800"                   <div>
  stock="100"                     <p>カレー</p>
/>                                <p>¥800-</p>
                                  <p>在庫100個</p>
                                </div>
```

**親が情報を渡し、子が受け取って表示する** — これがReactのコンポーネント設計の基本。

---

## 6. Propsはどこからでも渡せる

今のコードはPropsを直接書いている（ハードコード）：

```jsx
// 今の状態：直接書いている
<ProductCard productName="カレー" price="800" stock="100" />
```

実際のアプリでは、バックエンドのデータベースからデータを取得してPropsに渡す：

```jsx
function App() {
  const [products, setProducts] = useState([]);

  // バックエンドAPIからデータを取得
  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));  // ← DBのデータが入る
  }, []);

  return (
    <>
      {products.map(product => (
        <ProductCard
          productName={product.name}   // ← DBの値をPropsに渡す
          price={product.price}
          stock={product.stock}
        />
      ))}
    </>
  );
}
```

### データの流れ

```
データベース
    ↓
バックエンド (API)
    ↓
fetch() で取得
    ↓
useState で保存
    ↓
Props として ProductCard に渡す
    ↓
画面に表示
```

`ProductCard` コンポーネント自体は変わらず、**渡すデータの出どころが変わるだけ**。  
データがどこから来ても同じ部品を使い回せるのがコンポーネント設計のメリット。
