import React from 'react';
import '../styles.css';

function ProductCard({ product, onAddToCart }) {

  return (
    <div key={product.id} className="group relative">
              <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
                <img
                  src={product.immagine}
                  alt={product.nome}
                  className="h-80 w-full object-contain object-center lg:h-80 lg:w-full"
                />
              </div>
              <div className="mt-4 flex justify-between">
                <div>
                  <h3 className="text-sm text-gray-700">
                    <a href={"href"}>
                      <span aria-hidden="true" className="absolute inset-0" />
                      {product.nome}
                    </a>
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{"colore"}</p>
                </div>
                <p className="text-sm font-medium text-gray-900">${product.costo}</p>
              </div>
            </div>
  );
}



export default ProductCard;
