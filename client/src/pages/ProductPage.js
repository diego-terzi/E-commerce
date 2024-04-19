// src/pages/ProductPage.js
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

function ProductPage() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                setProducts(response.data);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        }

        fetchProducts();
    }, []);

    return (
        <div className="product-list">
            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                 {products.map(product => (  
                    <ProductCard key={product.id} product={product} onAddToCart={() => console.log('Add to cart', product)} />
                ))}
            </div>
        </div>
    );
}

export default ProductPage;
