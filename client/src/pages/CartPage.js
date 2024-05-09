import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCart from '../components/ProductCart';
import PayPalButton from '../components/PayPalButton';

function CartPage() {
  const [products, setProducts] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [paypalReady] = useState(false);

  
  useEffect(() => {
    async function fetchProducts() {
      const token = localStorage.getItem('token'); // Prendi il token salvato
      if (!token) {
        setIsLoggedIn(false);
      } else {
        setIsLoggedIn(true);
      }
      try {
            console.log('Token:', token);
            const response = await axios.post('http://localhost:5000/api/cart', {}, {
                headers: {
                    'authorization': `Bearer ${token}` // Inserisci il token nell'header di autorizzazione
                }
            });
            setProducts(response.data);
            console.log('(2 volte qua');
        } catch (error) {
            console.error('Failed to fetch products:', error);
        }
    }

    fetchProducts();
}, []);


  const handleIncreaseQuantity = async (productCode) => {
    const token = localStorage.getItem('token'); // Prendi il token salvato
    const product = products.find(p => p.codice === productCode); //cerco il prodotto con l'id passato
    if (!product) return;

    const newQuantity = product.quantita + 1;
    try {
      await axios.post('http://localhost:5000/api/cart/update', {
        codice: productCode,
        quantita: newQuantity
      }, {
        headers: {
          'authorization': `Bearer ${token}`  // Inserisci il token nell'header di autorizzazione
        }
      });

      const updatedProducts = products.map(product => {
        if (product.codice === productCode) {
          return { ...product, quantita: newQuantity };
        }
        return product;
      });

      setProducts(updatedProducts);

    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const handleDecreaseQuantity = async (productCode) => {
    const token = localStorage.getItem('token'); // Prendi il token salvato
    const product = products.find(p => p.codice === productCode);
    if (!product) return;
  
    // Controlla che la quantità non sia già al minimo (1 in questo caso)
    if (product.quantita > 1) {
      const newQuantity = product.quantita - 1;
  
      try {
        await axios.post('http://localhost:5000/api/cart/update', {
          codice: productCode,
          quantita: newQuantity
        }, {
          headers: {
            'authorization': `Bearer ${token}`  // Inserisci il token nell'header di autorizzazione
          }
        });
  
        const updatedProducts = products.map(product => {
          if (product.codice === productCode) {
            return { ...product, quantita: newQuantity };
          }
          return product;
        });
  
        setProducts(updatedProducts);
  
      } catch (error) {
        console.error('Failed to decrease quantity:', error);
      }
    }
  };

  const calculateSubtotal = () => {
    return products.reduce((total, product) => total + product.costo * product.quantita, 0).toFixed(2);
  };

  if (!isLoggedIn) {
    return (
      <div className="bg-gray-100 h-screen flex justify-center items-center">
        <h1 className="text-xl font-semibold">Please log in first</h1>
      </div>
    );
  }

  if (products.length === 0 && isLoggedIn) {
    return (
      <div className="bg-gray-100 h-screen flex justify-center items-center">
        <h1 className="text-xl font-semibold">Cart Empty</h1>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-3">
            <div className="bg-white rounded-lg shadow-md p-6 mb-4">
              <div className="grid grid-cols-5 text-left font-semibold mb-4">
                <div className="col-span-2">Product</div>
                <div className="col-span-1 text-center">Price</div>
                <div className="col-span-1 text-center">Quantity</div>
                <div className="col-span-1 text-center">Total</div>
              </div>
              {products.map(product => (
                <ProductCart key={product.id} product={product} onIncreaseQuantity={() => handleIncreaseQuantity(product.codice)} onDecreaseQuantity={() => handleDecreaseQuantity(product.codice)}/>
              ))}
            </div>
          </div>
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-semibold mb-4">Summary</h2>
                <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${calculateSubtotal()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Taxes</span>
                <span>$1.99</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span>$3.99</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">${(parseFloat(calculateSubtotal()) + 1.99 + 3.99).toFixed(2)}</span>
              </div>
                {paypalReady ? (
                    <PayPalButton total={(parseFloat(calculateSubtotal()) + 1.99 + 3.99).toFixed(2)} />
                ) : (
                    <div>Loading PayPal...</div>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;