// rafce と入力後タブキーを押してください
import React from 'react';

const ProductCard = ({dayNumber, spotName01, spotName02, hotelName }) => {
  return (
    <div>
        <p>DAY {dayNumber}</p>
        <p>{spotName01}</p>
        <p>{spotName02}</p>
        <p>{hotelName}</p>
    </div>
  );
};

export default ProductCard;


// const ProductCard = ({productName, price, stock}) => {
//   return (
//     <div>
//         <p>{productName}</p>
//         <p>¥{price}-</p>
//         <p>在庫{stock}個</p>
//     </div>
//   );
// };