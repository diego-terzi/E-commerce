//questo file contiene i metodi di accesso al database
const db = require('../config/db');

//tutti i prodotti con tutti gli attributi
exports.getProducts = (req, res) => {
    db.query("SELECT * FROM PRODOTTI", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.status(200).json(results);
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

//ID_prodotto, quantità per ogni valutazione
exports.getRatings = (req, res) => {
    db.query("SELECT * FROM RATINGS", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {  //DA IMPLEMENTARE
            const ratingCounts = {};

            results.forEach(result => {
                if (!ratingCounts[result.id]) {
                    ratingCounts[result.id] = 0;
                }
                ratingCounts[result.id]++;
            }

            res.status(200).json(ratingCounts);
        }
    });
};

// Aggiungi qui gli altri metodi per CRUD, due metodi per ogni tabella del database per prendere e aggiungere
// magari anche modificare etc
