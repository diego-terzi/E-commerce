//questo file contiene i metodi di accesso al database
const db = require('../config/db');

//tutti i prodotti con tutti gli attributi standard.    AL MOMENTO INUTILIZZATAAAAAAAAAA
exports.getProducts = (req, res) => {
    db.query("SELECT * FROM PRODOTTI", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.status(200).json(results);
        }
    });
};

//poi togli Improved e elimina l'altra funzione
exports.getProductsImproved = (req, res) => {
    db.query("SELECT * FROM PRODOTTI", (err, products) => {
        if (err) {
            res.status(500).send(err);
        } else {
            db.query("SELECT * FROM RATINGS", (err, ratings) => {
                if (err) {
                    res.status(500).send(err);
                } else {
                    const ratingSums = {};
                    const ratingCounts = {};

                    ratings.forEach(rating => {
                        if (!ratingSums[rating.id]) {
                            ratingSums[rating.id] = 0;
                            ratingCounts[rating.id] = 0;
                        }
                        ratingSums[rating.id] += rating.valutazione;
                        ratingCounts[rating.id]++;
                    });

                    // Calcola la media delle valutazioni per prodotto
                    const averageRatings = {};
                    for (const id in ratingSums) {
                        averageRatings[id] = ratingSums[id] / ratingCounts[id];
                    }

                    // Aggiungi la media delle valutazioni ai dati del prodotto
                    products.forEach(product => {
                        product.valutazioneMedia = averageRatings[product.id] || 0;
                    });

                    res.status(200).json(products);
                }
            });
        }
    });
};

//coppie ID_prodotto, valutazione_media
exports.getRatings = (req, res) => {
    db.query("SELECT * FROM RATINGS", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            const ratingSums = {};
            const ratingCounts = {};

            results.forEach(result => {
                if (!ratingSums[result.id]) {
                    ratingSums[result.id] = 0;
                    ratingCounts[result.id] = 0;
                }
                ratingSums[result.id] += result.valutazione;
                ratingCounts[result.id]++;
            });

            // Calcola la media delle valutazioni per prodotto
            const averageRatings = {};
            for (const id in ratingSums) {
                averageRatings[id] = ratingSums[id] / ratingCounts[id];
            }

            res.status(200).json(averageRatings);
        }
    });
};


//restituisce un array numeroValutazioni[id][valutazione] e ogni valore restituisce il conteggio
exports.getRatings = (req, res) => {
    db.query("SELECT * FROM RATINGS", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {  //IMPLEMENTALO
            const numeroValutazioni = {};

            results.forEach(result => {
                if (!numeroValutazioni[result.id]) {
                    numeroValutazioni[result.id] = {};
                }
                if (!numeroValutazioni[result.id][result.rating]) {
                    numeroValutazioni[result.id][result.rating] = 0;
                }
                //alla fine per ogni recensione aggiungo al suo ID un ++ sulla valutazione
                numeroValutazioni[result.id][result.rating]++;
            });

            res.status(200).json(numeroValutazioni);
        }
    });
};

// Aggiungi qui gli altri metodi per CRUD, due metodi per ogni tabella del database per prendere e aggiungere
// magari anche modificare etc