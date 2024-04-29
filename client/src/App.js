import React, { useEffect} from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';  // Assicurati che il percorso sia corretto
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';


function App() {

  // checkLog() è una funzione che lancia un evento personalizzato per vedere se era aperta una sessione
  useEffect(() => {
    function checkLog() {
      window.dispatchEvent(new CustomEvent('checkLog'));
    }
    checkLog();
  }, []);

  return (
    <Router>
      <Navbar />
      <style> {`
          body {
            padding-top: 70px; // Assumi che la navbar sia alta 64px
          }
      `}
      </style>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

      </Routes>
    </Router>
  );
}

export default App;
