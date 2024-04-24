
import React from 'react';

function ProductCard({ product, onIncreaseQuantity, onDecreaseQuantity}) {
  return (
    <tr>
      <td className="py-4">
        <div className="flex items-center">
          <img className="h-16 w-16 mr-4" src={product.image} alt={product.name} />
          <span className="font-semibold">{product.name}</span>
        </div>
      </td>
      <td className="py-4">${product.price}</td>
      <td className="py-4">
        <div className="flex items-center">
          <button className="border rounded-md py-2 px-4 mr-2" onClick={onDecreaseQuantity}>-</button>
          <span className="text-center w-8">{product.quantity}</span>
          <button className="border rounded-md py-2 px-4 ml-2" onClick={onIncreaseQuantity}>+</button>
        </div>
      </td>
      <td className="py-4">{product.price * product.quantity}</td>
    </tr>
  );
}

export default ProductCard;
