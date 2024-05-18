import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../logo-final.png';

function Navbar() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const navigate = useNavigate();

    const handleLogout = useCallback(() => { // Avvolgi handleLogout con useCallback
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        setIsLoggedIn(false);
        navigate('/login');
    }, [navigate]); // Aggiungi navigate come dipendenza

    const checkLoginStatus = useCallback(async () => {
        const token = localStorage.getItem('token');
        const storedUsername = localStorage.getItem('username');
    
        if (token) {
            try {
                // Supponiamo di avere un endpoint per verificare il token
                const response = await fetch('http://localhost:5000/api/verifyToken', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ token }),
                });
    
                if (response.ok) {
                    const data = await response.json();
                    if (data.valid) {
                        setIsLoggedIn(true);
                        setUsername(storedUsername);
                    } else {
                        handleLogout();
                    }
                } else {
                    handleLogout();
                }
            } catch (error) {
                console.error('Errore nella verifica del token:', error);
                handleLogout();
            }
        } else {
            setIsLoggedIn(false);
            setUsername('');
        }
    }, [handleLogout]);
    
    useEffect(() => {
        checkLoginStatus();
    
        const intervalId = setInterval(checkLoginStatus, 5 * 60 * 1000); // 5 minuti in millisecondi
    
        const handleStorageChange = () => {
            checkLoginStatus();
        };
    
        window.addEventListener('localStorageChanged', handleStorageChange);
        window.addEventListener('checkLog', handleStorageChange);
    
        return () => {
            window.removeEventListener('localStorageChanged', handleStorageChange);
            window.removeEventListener('checkLog', handleStorageChange);
        
            clearInterval(intervalId);
        };
    }, [checkLoginStatus]); // checkLoginStatus è ora memorizzata, quindi non cambierà ad ogni render

    return (
        <nav className="bg-white dark:bg-gray-900 fixed w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-3">
                <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src={logo} className="h-12" alt="Logo" />
                    <span className="self-center text-2xl font-semibold whitespace-nowrap text-sm dark:text-white">INTERRUPT-21h</span>
                </a>
                <div className="flex md:order-2">
                    {isLoggedIn ? (
                        <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-900 dark:text-white">{username}</span>
                            <button onClick={handleLogout} className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                            Login/Registrazione
                        </Link>
                    )}
                    <button type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-sticky" aria-expanded="false">
                        <span className="sr-only">Open main menu</span>
                        <svg className="w-5 h-5" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>
                </div>
                <div className="hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
                    <ul className="flex flex-col p-4 mt-4 bg-gray-50 rounded-lg border border-gray-100 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                        <li><Link to="/" className="block py-2 pr-4 pl-3 text-blue-700 rounded md:bg-transparent md:p-0 md:hover:text-blue-700 md:p-0 dark:hover:text-white md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700" aria-current="page">Home</Link></li>
                        <li><Link to="/products" className="block py-2 pr-4 pl-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:hover:text-white md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700">Prodotti</Link></li>
                        <li><Link to="/cart" className="block py-2 pr-4 pl-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 dark:hover:text-white md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700">Carrello</Link></li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
