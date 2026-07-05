import { useState } from 'react'
import './App.css'
import ProductCard from "./components/ProductCard";
import styles from "./App.module.css";

// 商品データ（あとで自由に増やせます）
const products = [
  { id: 1, name: "Tシャツ", price: 2980, stock: 12 },
  { id: 2, name: "マグカップ", price: 1200, stock: 0 },
  { id: 3, name: "ステッカー", price: 400, stock: 88 },
  { id: 1, name: "Tシャツ", price: 2980, stock: 12 },
  { id: 2, name: "マグカップ", price: 1200, stock: 0 },
  { id: 3, name: "ステッカー", price: 400, stock: 88 },
    { id: 1, name: "Tシャツ", price: 2980, stock: 12 },
  { id: 2, name: "マグカップ", price: 1200, stock: 0 },
  { id: 3, name: "ステッカー", price: 400, stock: 88 },
    { id: 1, name: "Tシャツ", price: 2980, stock: 12 },
  { id: 2, name: "マグカップ", price: 1200, stock: 0 },
  { id: 3, name: "ステッカー", price: 400, stock: 88 },
];

function App() {
  return (
    <>
      <h1>MyShop 管理画面</h1>
      <div className={styles.list}>
        
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            stock={product.stock}
          />
        ))}
      </div>
    </>
  );
}

export default App;


// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import ProductCard from './components/ProductCard'


// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <h1>Hellow React World!</h1>
//       <h2>React Hello World!</h2>
//       <ProductCard
//         dayNumber = "1"
//         spotName01 = "四天王寺"
//         spotName02 = "難波八坂神社"
//         hotelName = "クロスホテル大阪"
//       />
//       <ProductCard
//         dayNumber = "2"
//         spotName01 = "海遊館"
//         spotName02 = "天保山大観覧車"
//         hotelName = "ホテル近鉄ユニバーサル・シティ"
//       />
//       <ProductCard
//         dayNumber = "3"
//         spotName01 = "大阪城公園"
//         spotName02 = "梅田スカイビル"
//         hotelName = "ダイワロイネットホテル大阪堺筋本町"
//       />
//     </>
//   );
// }

// export default App





//   return (
//     <>
//       <h1>Hellow React World!</h1>
//       <h2>React Hello World!</h2>
//       <ProductCard
//         productName = "カレー"
//         price =  "800"
//         stock = "100"
//       />
//       <ProductCard
//         productName = "ラーメン"
//         price =  "900"
//         stock = "150"
//       />
//       <ProductCard
//         productName = "うどん"
//         price =  "400"
//         stock = "200"
//       />
//     </>
//   );
// }

