import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import axios from 'axios';

function useQuery() {
    const { search } = useLocation();
    return React.useMemo(() => new URLSearchParams(search), [search]);
}

function ProductPage() {
    const query = useQuery();
    const navigate = useNavigate(); // Utilizza useNavigate al posto di useHistory
    const initialCategory = query.get('categoria');

    const [products, setProducts] = useState([]);
    const [sortOrder, setSortOrder] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(initialCategory || '');
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isSortOpen, setIsSortOpen] = useState(false);

    useEffect(() => {
        async function fetchProducts() {
            const params = new URLSearchParams();
            if (selectedCategory) params.append('categoria', selectedCategory);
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
    }, [selectedCategory, sortOrder]);

    useEffect(() => {
        // Aggiorna l'URL quando cambia selectedCategory
        const params = new URLSearchParams();
        if (selectedCategory) {
            params.append('categoria', selectedCategory);
            navigate(`/products?${params.toString()}`, { replace: true });
        } else {
            navigate('/products', { replace: true });
        }
    }, [selectedCategory, navigate]);

    return (
        <div className="mt-8 relative px-6 sm:px-10 lg:px-12">
            <div className="flex justify-center items-center mb-10 space-x-10">
                <div className="relative" style={{ marginRight: '120px' }}> {/* Margine destro manuale */}
                    <button id="categoryDropdownButton" data-dropdown-toggle="dropdownCategory" 
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-base px-6 py-3 text-center inline-flex items-center" 
                        type="button" onClick={() => setIsCategoryOpen(!isCategoryOpen)}>
                        Scegli Categoria
                        <svg className="w-4 h-4 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/>
                        </svg>
                    </button>
                    <div id="dropdownCategory" className={`z-10 ${isCategoryOpen ? '' : 'hidden'} absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700`}>
                        <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="categoryDropdownButton">
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => { setSelectedCategory(''); setIsCategoryOpen(false); }}>
                                    Tutti i Prodotti
                                </button>
                            </li>
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => { setSelectedCategory('CPU'); setIsCategoryOpen(false); }}>
                                    CPU
                                </button>
                            </li>
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => { setSelectedCategory('GPU'); setIsCategoryOpen(false); }}>
                                    GPU
                                </button>
                            </li>
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => { setSelectedCategory('alimentatori'); setIsCategoryOpen(false); }}>
                                    Alimentatori
                                </button>
                            </li>
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => { setSelectedCategory('MB'); setIsCategoryOpen(false); }}>
                                    Schede Madri
                                </button>
                            </li>
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => { setSelectedCategory('RAM'); setIsCategoryOpen(false); }}>
                                    Memorie RAM
                                </button>
                            </li>
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => { setSelectedCategory('SSD'); setIsCategoryOpen(false); }}>
                                    SSD
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="relative" style={{ marginLeft: '100px' }}> {/* Margine sinistro manuale */}
                    <button id="sortDropdownButton" data-dropdown-toggle="dropdownSort" 
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-base px-6 py-3 text-center inline-flex items-center" 
                        type="button" onClick={() => setIsSortOpen(!isSortOpen)}>
                        Ordina Prezzo
                        <svg className="w-4 h-4 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/>
                        </svg>
                    </button>
                    <div id="dropdownSort" className={`z-10 ${isSortOpen ? '' : 'hidden'} absolute bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700`}>
                        <ul className="py-2 text-sm text-gray-700 dark:text-gray-200" aria-labelledby="sortDropdownButton">
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => {setSortOrder('asc'); setIsSortOpen(false);}}>
                                    Prezzo Crescente
                                </button>
                            </li>
                            <li>
                                <button className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => {setSortOrder('desc'); setIsSortOpen(false);}}>
                                    Prezzo Decrescente
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="product-list grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-12">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} navigate={navigate} /> 
                ))}
            </div>
        </div>
    );
}

export default ProductPage;
