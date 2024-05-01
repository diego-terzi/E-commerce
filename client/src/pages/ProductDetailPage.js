import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

// Dummy function to fetch product details
const fetchProductDetails = (id) => {
  // This should be replaced with an actual API call
  return Promise.resolve({
    id: id,
    name: "Apple iMac 24\" All-In-One Computer",
    price: "1249.99",
    description: "Studio quality three mic array for crystal clear calls and voice recordings...",
    image: "https://flowbite.s3.amazonaws.com/blocks/e-commerce/imac-front.svg",
    imageDark: "https://flowbite.s3.amazonaws.com/blocks/e-commerce/imac-front-dark.svg",
    rating: 5,
    reviewsCount: 345,
  });
};

function ProductDetailPage() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProductDetails(productId).then(setProduct);
  }, [productId]);

  if (!product) {
    return <div>Loading...</div>; // or any other loading state representation
  }

  return (
    <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
      <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
          <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
            <img className="w-full dark:hidden" src={product.image} alt={product.name} />
            <img className="w-full hidden dark:block" src={product.imageDark} alt={product.name} />
          </div>

          <div className="mt-6 sm:mt-8 lg:mt-0">
            <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
              {product.name}, Apple M1, 8GB RAM, 256GB SSD, Mac OS, Pink
            </h1>
            <div className="mt-4 sm:items-center sm:gap-4 sm:flex">
              <p className="text-2xl font-extrabold text-gray-900 sm:text-3xl dark:text-white">
                ${product.price}
              </p>

              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                {/* Placeholder for star rating component */}
                <div className="flex items-center gap-1">
                  {/* Render stars based on rating */}
                  {[...Array(5)].map((_, index) => (
                    <svg key={index} className={`w-4 h-4 ${index < product.rating ? 'text-yellow-300' : 'text-gray-300'}`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24h-7.19L12 2 9.19 9.24H2l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm font-medium leading-none text-gray-500 dark:text-gray-400">
                  ({product.rating.toFixed(1)})
                </p>
                <a href="#" className="text-sm font-medium leading-none text-gray-900 underline hover:no-underline dark:text-white">
                  {product.reviewsCount} Reviews
                </a>
              </div>
            </div>

            {/* Actions like Add to Favorites and Add to Cart */}
            <div className="mt-6 sm:gap-4 sm:items-center sm:flex sm:mt-8">
              {/* Example of Add to Favorites button */}
              <button className="flex items-center justify-center py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700">
                {/* Icon placeholder */}
                Add to favorites
              </button>
              {/* Example of Add to Cart button */}
              <button className="text-white mt-4 sm:mt-0 bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-primary-600 dark:hover:bg-primary-700 focus:outline-none dark:focus:ring-primary-800 flex items-center justify-center">
                Add to cart
              </button>
            </div>

            <hr className="my-6 md:my-8 border-gray-200 dark:border-gray-800" />

            <p className="mb-6 text-gray-500 dark:text-gray-400">
              {product.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailPage;
