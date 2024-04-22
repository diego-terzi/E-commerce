import React from 'react';

function ReviewsSection() {
    const reviews = [
        {
            id: 1,
            text: "Ottimo prodotto, qualità eccellente e consegna veloce!",
            author: "Giovanni Rossi"
        },
        {
            id: 2,
            text: "Assistenza clienti impeccabile, molto soddisfatto dell'acquisto.",
            author: "Maria Bianchi"
        },
        {
            id: 3,
            text: "Rapporto qualità-prezzo insuperabile, consigliato.",
            author: "Luca Verdi"
        }
    ];

    return (
        <div className="reviews-section bg-gray-100 p-4 flex flex-col items-center"> {/* Utilizziamo flex e flex-col per centrare le recensioni */}
            <h2 className="text-xl font-bold mb-4">Cosa dicono i nostri clienti</h2>
            <div className="space-y-3">
                {reviews.map(review => (
                    <div key={review.id} className="review text-gray-600 italic text-center"> {/* Aggiungiamo la classe text-center per centrare il testo */}
                        "{review.text}" - <strong>{review.author}</strong>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ReviewsSection;
