// src/pages/HomePage.js
import React from 'react';
import SearchBar from '../components/SearchBar';

function HomePage() {
    const handleSearch = (term) => {
        console.log('Search for:', term);
        // Potresti qui aggiungere logica per filtrare i prodotti o fare una nuova chiamata API
    };

    return (
        <div>
            <h1>Benvenuto al nostro e-commerce!</h1>
            <SearchBar onSearch={handleSearch} />
            <p>Scopri i nostri prodotti in evidenza!</p>
        </div>
    );
}

export default HomePage;
