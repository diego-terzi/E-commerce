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
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOrder, setSortOrder] = useState('');
    const query = useQuery();
    const category = query.get('categoria');

    useEffect(() => {
        async function fetchProducts() {
            const params = new URLSearchParams();
            if (category) params.append('categoria', category);
            if (searchTerm) params.append('search', searchTerm);
            if (sortOrder) params.append('sort', sortOrder);

            try {
                const url = `http://localhost:5000/api/products?${params.toString()}`;
                const response = await axios.get(url);
                setProducts(response.data);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        }

        fetchProducts();
    }, [category, searchTerm, sortOrder]);

    return (
        <div>
            <div className="flex justify-center mt-4">
                <input type="text" placeholder="Cerca prodotti..." className="input input-bordered w-full max-w-xs"
                       onChange={(e) => setSearchTerm(e.target.value)} />
                <select onChange={(e) => setSortOrder(e.target.value)} className="select select-bordered ml-2">
                    <option value="">Ordina Per</option>
                    <option value="price_low_high">Prezzo Crescente</option>
                    <option value="price_high_low">Prezzo Decrescente</option>
                    <option value="rating_high_low">Migliori Recensioni</option>
                </select>
            </div>
            <div className="product-list mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} onAddToCart={() => console.log('Add to cart', product)} />
                ))}
            </div>
        </div>
    );
}

export default ProductPage;
