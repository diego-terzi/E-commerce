import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import ProductCart from '../components/ProductCart';
import PayPalButton from '../components/PayPalButton';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate

function CartPage() {
  const [products, setProducts] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate(); // Utilizza useNavigate

  useEffect(() => {
    let isMounted = true; // Flag per controllare il mount status

    async function fetchProducts() {
        const token = localStorage.getItem('token');
        if (!token) {
            setIsLoggedIn(false);
        } else {
            setIsLoggedIn(true);
            try {
                console.log('Token:', token);
                const response = await axios.post('http://localhost:5000/api/cart', {}, {
                    headers: {
                        'authorization': `Bearer ${token}`
                    }
                });
                if (isMounted) {
                    setProducts(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch products:', error);
            }
        }
    }

    fetchProducts();

    return () => {
        isMounted = false; // Imposta il flag su false quando il componente si smonta
    };
}, []);

const handleRemoveProduct = async (productCode) => {
  const token = localStorage.getItem('token');
  const newProducts = products.filter(p => p.codice !== productCode);
  setProducts(newProducts); // Aggiornamento ottimistico dello stato

  try {
    await axios.post('http://localhost:5000/api/cart/remove', {
      codice: productCode
    }, {
      headers: {
        'authorization': `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error('Failed to remove product:', error);
    // Potresti voler gestire un rollback in caso di errore, ad esempio:
    // fetchProducts(); // Ricarica i prodotti nel carrello
  }
};


const handleIncreaseQuantity = async (productCode) => {
  const token = localStorage.getItem('token'); 
  const productIndex = products.findIndex(p => p.codice === productCode); 
  if (productIndex === -1) return;

  const newProducts = [...products];
  newProducts[productIndex].quantita += 1;
  setProducts(newProducts);  // Aggiornamento ottimistico dello stato

  try {
    await axios.post('http://localhost:5000/api/cart/update', {
      codice: productCode,
      quantita: newProducts[productIndex].quantita
    }, {
      headers: {
        'authorization': `Bearer ${token}`
      }
    });
  } catch (error) {
    console.error('Failed to update quantity:', error);
    newProducts[productIndex].quantita -= 1;  // Ripristina la quantità in caso di errore
    setProducts(newProducts);
  }
};

const handleDecreaseQuantity = async (productCode) => {
  const token = localStorage.getItem('token'); 
  const productIndex = products.findIndex(p => p.codice === productCode); 
  if (productIndex === -1 || products[productIndex].quantita === 1) return;  // Previene la diminuzione sotto 1

  const newProducts = [...products];
  newProducts[productIndex].quantita -= 1;
  setProducts(newProducts);  // Aggiornamento ottimistico dello stato

  try {
    await axios.post('http://localhost:5000/api/cart/update', {
      codice: productCode,
      quantita: newProducts[productIndex].quantita
    }, {
      headers: {
        'authorization': `Bearer ${token}` 
      }
    });
  } catch (error) {
    console.error('Failed to decrease quantity:', error);
    newProducts[productIndex].quantita += 1;  // Ripristina la quantità in caso di errore
    setProducts(newProducts);
  }
};

const handlePaypalButtonClick = () => {
  // Dopo il pagamento, reindirizza l'utente a "/"
  navigate("/");
};

const calculateSubtotal = useCallback(() => {
  return products.reduce((total, product) => total + product.costo * product.quantita, 0).toFixed(2);
}, [products]); // Aggiungi le dipendenze di calculateSubtotal qui

const calculateTotal = useCallback(() => {
  return (parseFloat(calculateSubtotal()) + 1.99 + 3.99).toFixed(2);
}, [calculateSubtotal]);

  if (!isLoggedIn) {
    return (
      <div className="bg-gray-100 h-screen flex justify-center items-center">
        <h1 className="text-5xl font-semibold">Please log in first</h1>
      </div>
    );
  }

  if (products.length === 0 && isLoggedIn) {
    return (
      <div className="bg-gray-100 h-screen flex justify-center items-center">
        <h1 className="text-5xl font-semibold">Cart Empty</h1>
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
                <ProductCart key={product.id} product={product}     onRemoveProduct={() => handleRemoveProduct(product.codice)} 
                onIncreaseQuantity={() => handleIncreaseQuantity(product.codice)} onDecreaseQuantity={() => handleDecreaseQuantity(product.codice)}/>
              ))}
            </div>
          </div>
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 z-20">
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
              <PayPalButton onClick={handlePaypalButtonClick} calculateTotal={calculateTotal} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;