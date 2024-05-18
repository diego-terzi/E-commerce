import React from 'react';
import logo from '../logo-final2.png';

function AboutSection() {

    return (
        <div className="about-section flex items-center bg-white p-8 justify-center">
            <img src={logo} alt="Logo" className="w-48 h-auto" />
            <div className="ml-8 text-center">
                <h1 className="text-5xl font-roboto font-bold">Interrupt-21h: Tecnologia di Domani, Oggi</h1>
            </div>
        </div>
    );
}

export default AboutSection;