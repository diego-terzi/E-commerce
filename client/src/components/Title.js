import React from 'react';
import logo from '../logo-final2.png';
import '../fonts.css'; // Assicurati di importare il file CSS

function AboutSection() {
    return (
        <div className="about-section flex items-center bg-white p-8 justify-center">
            <img src={logo} alt="Logo" className="w-48 h-auto" />
            <div className="ml-8 text-center">
                <h1 className="text-9xl font-bold mb-4" style={{ fontFamily: 'Steel' }}>Interrupt-21H</h1>
                <p className="text-gray-400 text-3xl font-cursive">La tecnologia di domani, oggi</p>
            </div>
        </div>
    );
}

export default AboutSection;
