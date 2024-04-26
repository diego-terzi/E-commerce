import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCart from '../components/ProductCart';


function CartPage() {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    async function fetchProducts() {
        try {
            const token = localStorage.getItem('token'); // Prendi il token salvato
            console.log('Token:', token);
            const response = await axios.post('http://localhost:5000/api/cart', {}, {
                headers: {
                    'authorization': `Bearer ${token}` // Inserisci il token nell'header di autorizzazione
                }
            });
            setProducts(response.data);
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

  return (
    <div className="bg-gray-100 h-screen py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl font-semibold mb-4">Shopping Cart</h1>
        <div className="flex flex-col md:flex-row gap-4">
        <div className="md:w-3/4">
          <div className="bg-white rounded-lg shadow-md p-6 mb-4">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left font-semibold">Product</th>
                <th className="text-left font-semibold">Price</th>
                <th className="text-left font-semibold">Quantity</th>
                <th className="text-left font-semibold">Total</th>
              </tr>
            </thead>
          </table>
            </div>
              <div className="product-list">
                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                  {products.map(product => (  
                    <ProductCart key={product.id} product={product} onIncreaseQuantity={() => handleIncreaseQuantity(product.codice)} onDecreaseQuantity={() => handleDecreaseQuantity(product.codice)}/>
                  ))}
                </div>
              </div>
          </div>
          <div className="md:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold mb-4">Summary</h2>
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>$19.99</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Taxes</span>
                <span>$1.99</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span>$0.00</span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">$21.98</span>
              </div>
              <button className="bg-blue-500 text-white py-2 px-4 rounded-lg mt-4 w-full">Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;