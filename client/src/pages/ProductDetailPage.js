import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProductDetailPage() {
  const { productId: id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProductDetails() {
      try {
        const response = await axios.get(`http://localhost:5000/api/product/${id}`);
        setProduct(response.data); // Assumiamo che la risposta sia direttamente il dettaglio del prodotto
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch product details:', error);
        setError('Failed to load product data');
        setLoading(false);
      }
    }

    fetchProductDetails();
  }, [id]);

  if (loading) {
    return <div className="text-center"><p>Loading...</p></div>;
  }

  if (error) {
    return <div className="text-center text-red-500"><p>Error: {error}</p></div>;
  }

  if (!product) {
    return <div className="text-center"><p>Product not found.</p></div>;
  }

  const increaseQuantity = () => {
    setProduct((prevProduct) => ({
      ...prevProduct,
      quantita: prevProduct.quantita + 1
    }));
  };

  const decreaseQuantity = () => {
    setProduct((prevProduct) => ({
      ...prevProduct,
      quantita: prevProduct.quantita > 1 ? prevProduct.quantita - 1 : 1
    }));
  };

  return (
    <section className="py-8 bg-white md:py-16 antialiased">
      <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
          <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
            <img className="w-full" src={product.immagine} alt={product.nome} />
          </div>

          <div className="mt-6 sm:mt-8 lg:mt-0">
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl">
              {product.nome}
            </h1>
            <div className="mt-4 sm:items-center sm:gap-4 sm:flex">
              <p className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                ${product.costo.toFixed(2)}
              </p>

              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, index) => (
                    <svg key={index} className={`w-4 h-4 ${index < product.averageRating ? 'text-yellow-300' : 'text-gray-300'}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24h-7.19L12 2 9.19 9.24H2l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm font-medium leading-none text-gray-500">
                  ({product.costo})
                </p>
                <a href="#" className="text-sm font-medium leading-none text-gray-900 underline hover:no-underline">
                  {product.reviewsCount}
                </a>
              </div>
            </div>
            <div className="mt-6 sm:gap-2 sm:items-center sm:flex sm:mt-8">
              <button className="border rounded-lg py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white hover:bg-gray-100" onClick={decreaseQuantity}>-</button>
              <span className="mx-3 text-sm font-bold">{product.quantita}</span>
              <button className="border rounded-lg py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white hover:bg-gray-100" onClick={increaseQuantity}>+</button>
              <button className="ml-8 flex items-center justify-center py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 focus:z-10 focus:ring-4 focus:ring-gray-100">
                Add to Cart
              </button>
            </div>
            <hr className="my-6 md:my-8 border-gray-200" />
            <p className="mb-6 text-gray-500">
              {product.descrizione}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
