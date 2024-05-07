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
                Benvenuti su Interrupt21h, l'ecommerce nato dalla visione di due giovani imprenditori italiani, Matteo Barbieri e Diego Terzi. Nel lontano 2021, spinti da un ardente desiderio di realizzazione personale e dalla passione per la tecnologia, hanno dato vita a questa start-up con un obiettivo chiaro: rendere accessibili a tutti gli appassionati di tech i migliori prodotti sul mercato.

Matteo e Diego condividono una lunga amicizia e una passione comune per l'innovazione. Il loro viaggio imprenditoriale è iniziato con una semplice idea: creare uno spazio online dove gli amanti della tecnologia potessero trovare tutto ciò di cui hanno bisogno per alimentare la propria passione. È così che è nato Interrupt21h.

Fin dall'inizio, il focus di Matteo e Diego è stato quello di offrire una vasta gamma di prodotti tech, dalle GPU di ultima generazione alle RAM ad alte prestazioni, dalle CPU potenti alle schede madri affidabili. Ma Interrupt21h è più di un semplice negozio online; è il risultato di anni di esperienza nel settore e di una profonda comprensione delle esigenze degli appassionati di tecnologia.

Il nome stesso, Interrupt21h, è un omaggio al mondo della programmazione e dell'informatica, dove il codice 21h rappresenta un'interruzione software nel linguaggio Assembly, simbolo della continua innovazione e adattamento che caratterizza il settore tech.

Oggi, Interrupt21h è diventato un punto di riferimento per gli appassionati di tecnologia in Italia e oltre. Grazie alla dedizione e alla determinazione di Matteo e Diego, il nostro sito offre non solo prodotti di alta qualità, ma anche un'esperienza di shopping online impeccabile e un servizio clienti personalizzato.

Unisciti a noi in questo viaggio attraverso il mondo della tecnologia. Che tu sia un esperto del settore o un neofita, su Interrupt21h troverai tutto ciò di cui hai bisogno per alimentare la tua passione per la tech. Siamo qui per aiutarti a realizzare i tuoi progetti e a rendere le tue idee una realtà. Benvenuti su Interrupt21h, dove la tecnologia incontra la passione.
                </p>
            </div>
        </div>
    );
}

export default AboutSection;
