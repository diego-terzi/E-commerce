//questo file contiene i metodi di accesso al database
const db = require('../config/db');

//tutti i prodotti con tutti gli attributi, AGGIUNGICI ad ogni prodotto la media delle sue ratings
exports.getProducts = (req, res) => {
    db.query("SELECT * FROM PRODOTTI", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.status(200).json(results);
        }
    });
};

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

/*
//ID_prodotto, quantità per ogni valutazione, DA IMPLEMENTARE
exports.getRatings = (req, res) => {
    db.query("SELECT * FROM RATINGS", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {  //IMPLEMENTALO
            const ratingCounts = {};

            results.forEach(result => {
                if (!ratingCounts[result.id]) {
                    ratingCounts[result.id] = 0;
                }
                ratingCounts[result.id]++;
            }

            //res.status(200).json(ratingCounts);
        }
    });
};
*/
// Aggiungi qui gli altri metodi per CRUD, due metodi per ogni tabella del database per prendere e aggiungere
// magari anche modificare etc