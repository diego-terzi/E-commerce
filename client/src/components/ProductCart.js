import { FaTrash } from 'react-icons/fa'; // Assicurati di avere react-icons installato

function ProductCart({ product, onIncreaseQuantity, onDecreaseQuantity, onRemoveProduct }) {
  return (
    <div className="grid grid-cols-5 gap-2 items-center py-2">
      <div className="col-span-2 flex items-center">
        <img className="w-20 h-20 object-cover mr-4" src={product.immagine} alt={product.nome} />
        <span className="font-semibold">{product.nome}</span>
        <button className="ml-4 text-red-500" onClick={onRemoveProduct}>
          <FaTrash size={20} />
        </button>
      </div>
      <span className="col-span-1 text-center">${product.costo.toFixed(2)}</span>
      <div className="col-span-1 flex flex-col items-center justify-center">
        <div className="flex">
          <button className="border rounded-md py-1 px-3 text-sm" onClick={onDecreaseQuantity}>-</button>
          <span className="mx-2 text-sm font-semibold">{product.quantita}</span>
          <button className="border rounded-md py-1 px-3 text-sm" onClick={onIncreaseQuantity}>+</button>
        </div>
      </div>
      <span className="col-span-1 text-center font-semibold">${(product.costo * product.quantita).toFixed(2)}</span>
    </div>
  );
}

export default ProductCart;
