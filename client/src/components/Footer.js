// src/components/Footer.js
import React from 'react';

function Footer() {
    return (
        <footer className="bg-gray-800 text-white p-4">
            <div className="container items-start mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                    <h3 className="font-bold items-center text-lg">Contatti</h3>
                    <p>info@interrupt21h.com</p>
                    <p>+39 012 345 6789</p>
                </div>
                <div>
                    <h3 className="font-bold text-lg">Supporto</h3>
                    <p>assistance@interrupt21h.com</p>
                    <p>+39 987 654 3210</p>
                </div>
                <div>
                    <h3 className="font-bold text-lg">Social Media</h3>
                    <p>Seguici su Twitter, Facebook, Instagram</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
