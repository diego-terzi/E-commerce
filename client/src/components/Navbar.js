// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Prodotti</Link></li>
        <li><Link to="/cart">Carrello</Link></li>
        <li><Link to="/checkout">Checkout</Link></li>
        <li><Link to="/login">Login/Registrazione</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
