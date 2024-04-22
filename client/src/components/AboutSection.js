// src/components/AboutSection.js
import React from 'react';

function AboutSection() {
const logo = 'https://e7.pngegg.com/pngimages/768/54/png-clipart-nerd-logo-amity-university-dubai-child-glasses.png';  // Assicurati di sostituire con il percorso corretto

    return (
        <div className="about-section flex items-center bg-white p-8">
            <img src={logo} alt="Logo" className="w-48 h-auto" />
            <div className="ml-8">
                <h2 className="text-2xl font-bold">La nostra storia</h2>
                <p className="mt-2 text-gray-600">
                    Fondata nel 2021, la nostra azienda si impegna a offrire prodotti tech innovativi e di alta qualità. Siamo guidati dalla passione per la tecnologia e dal desiderio di portare sul mercato soluzioni che migliorano la vita quotidiana dei nostri clienti.
                </p>
            </div>
        </div>
    );
}

export default AboutSection;
