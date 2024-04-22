import React from 'react';
import '../styles.css';

// modifica href per dire in che pagina andare

function ProductCard({ product, onAddToCart }) {

  function StarRating({ rating }) {
    // Total number of stars for the rating
    const totalStars = 5;
  
    return (
      <div className="flex items-center">
        {[...Array(totalStars)].map((_, index) => (
          <svg key={index} className={`w-4 h-4 me-1 ${index < rating ? 'text-yellow-300' : 'text-gray-300'}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
          </svg>
        ))}
          <p class="ms-1 text-sm font-medium text-gray-500 dark:text-gray-400">{rating}</p>
          <p class="ms-1 text-sm font-medium text-gray-500 dark:text-gray-400">out of</p>
          <p class="ms-1 text-sm font-medium text-gray-500 dark:text-gray-400">{totalStars}</p>
      </div>
    );
  }
  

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
          <StarRating rating={product.valutazioneMedia} />
        </div>
        <p className="text-sm font-medium text-gray-900">${product.costo}</p>
      </div>
    </div>
  );
}

export default ProductCard;
