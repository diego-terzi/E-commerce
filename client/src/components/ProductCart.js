function ProductCart({ product, onIncreaseQuantity, onDecreaseQuantity }) {
  return (
    <tr className="border-b">
        <td className="py-4 px-4">
          <div className="flex items-center">
            <img className="h-full w-full mr-4" src={product.immagine} alt={product.nome} />
            <span className="font-semibold px-10">{product.nome}</span>
          </div>
        </td>
        <td className="py-2 px-40">${product.costo}</td>
        <td className="py-4 px-4">
          <div className="flex items-center">
            <button className="border rounded-md py-1 px-3 mr-2 text-sm" onClick={onDecreaseQuantity}>-</button>
            <span className="text-center w-8">{product.quantita}</span>
            <button className="border rounded-md py-1 px-3 ml-2 text-sm" onClick={onIncreaseQuantity}>+</button>
          </div>
        </td>
        <td className="py-4 px-4">${product.costo * product.quantita}</td>
      </tr>
  );
}

export default ProductCart;
