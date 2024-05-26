import React, { useState } from 'react';

function TopProductsCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const images = [
        "https://60a99bedadae98078522-a9b6cded92292ef3bace063619038eb1.ssl.cf2.rackcdn.com/images_BrandPromos_PowerPage_CPUvsGPU_Banner1.jpg",
        "https://60a99bedadae98078522-a9b6cded92292ef3bace063619038eb1.ssl.cf2.rackcdn.com/images_BrandPromos_PowerPage_CPUvsGPU_Banner3.jpg",
        "https://60a99bedadae98078522-a9b6cded92292ef3bace063619038eb1.ssl.cf2.rackcdn.com/images_BrandPromos_PowerPage_CPUvsGPU_Banner4.jpg",
        "https://60a99bedadae98078522-a9b6cded92292ef3bace063619038eb1.ssl.cf2.rackcdn.com/images_BrandPromos_PowerPage_CPUvsGPU_Banner2.jpg",
    ];

    const goToPrev = () => {
        setActiveIndex((prevIndex) =>
            prevIndex > 0 ? prevIndex - 1 : images.length - 1
        );
    };

    const goToNext = () => {
        setActiveIndex((prevIndex) =>
            prevIndex < images.length - 1 ? prevIndex + 1 : 0
        );
    };

    return (
        <div className="relative w-full flex flex-row justify-center items-center" style={{ margin: 0, padding: 0 }}>
            <div className="w-1/4 text-center" style={{ margin: 100, padding: 0, marginLeft: '9%' }}>
                <h2 className="text-3xl font-bold mb-4 " style={{ fontSize: '2.5rem' }}>Benvenuti nel nostro<br />  E-Commerce</h2>
                <p className="text-lg" style={{ fontSize: '1.25rem' }}>
                    Scopri la qualità dei nostri prodotti: componenti di ultima generazione, 
                    ideali per ogni esigenza di informatica. Siamo il posto giusto per trovare 
                    qualsiasi tipo di prodotto per PC, dalle schede madri ai processori, 
                    fino agli accessori più avanzati. Offriamo solo il meglio per garantire 
                    prestazioni eccellenti e soddisfazione totale. Esplora il nostro catalogo 
                    e trova tutto ciò di cui hai bisogno per il tuo setup ideale.
                </p>
            </div>
            <div className="w-3/4">
                <div id="animation-carousel" className="relative w-full flex flex-col justify-center items-center" style={{ height: '60vh' }}>
                    <div className="relative w-full h-full overflow-hidden rounded-lg shadow-lg bg-white p-4" style={{ maxWidth: '900px' }}>
                        {images.map((src, index) => (
                            <div
                                key={src}
                                className={`duration-200 ease-linear absolute inset-0 transition-opacity ${
                                    index === activeIndex ? "opacity-100" : "opacity-0"
                                }`}
                                style={{ display: index === activeIndex ? 'block' : 'none' }}
                            >
                                <img src={src} className="absolute block w-full h-full object-cover -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt={`Product ${index + 1}`} />
                            </div>
                        ))}
                    </div>
                    <button type="button" className="absolute top-1/2 transform -translate-y-1/2 left-[18%] z-19 flex items-center justify-center h-16 w-16 rounded-full bg-white bg-opacity-50 shadow-md cursor-pointer focus:outline-none" onClick={goToPrev} style={{ marginLeft: '-50px', border: '1px solid #ddd' }}>
                        <svg className="w-8 h-8 text-gray-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button type="button" className="absolute top-1/2 transform -translate-y-1/2 right-[18%] z-19 flex items-center justify-center h-16 w-16 rounded-full bg-white bg-opacity-50 shadow-md cursor-pointer focus:outline-none" onClick={goToNext} style={{ marginRight: '-50px', border: '1px solid #ddd' }}>
                        <svg className="w-8 h-8 text-gray-800" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TopProductsCarousel;
