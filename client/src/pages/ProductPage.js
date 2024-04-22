// src/pages/ProductPage.js
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
}

function ProductPage() {
    const [products, setProducts] = useState([]);
    const query = useQuery();
    const category = query.get('categoria'); // Ottenere il valore della categoria dall'URL

    useEffect(() => {
        async function fetchProducts() {
            try {
                const url = category 
                    ? `http://localhost:5000/api/products?categoria=${category}`
                    : 'http://localhost:5000/api/products'; // Usa il filtro di categoria se presente
                const response = await axios.get(url);
                setProducts(response.data);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        }

        fetchProducts();
    }, [category]); // Aggiungi category alle dipendenze per rifare la chiamata quando cambia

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
