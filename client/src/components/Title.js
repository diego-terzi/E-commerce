// src/components/AboutSection.js
import React from 'react';

function AboutSection() {
const logo = 'https://e7.pngegg.com/pngimages/768/54/png-clipart-nerd-logo-amity-university-dubai-child-glasses.png';  // Assicurati di sostituire con il percorso corretto

    return (
        <div className="about-section flex items-center bg-white p-8">
            <img src={logo} alt="Logo" className="w-48 h-auto" />
            <div className="ml-8">
                <h1 className="text-2xl font-bold">INTERRUPT-21H</h1>
            </div>
        </div>
    );
}

export default AboutSection;
