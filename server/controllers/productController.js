const db = require('../config/db');

exports.getProducts = (req, res) => {
    db.query("SELECT * FROM PRODOTTI", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.status(200).json(results);
        }
    });
};

// Aggiungi qui gli altri metodi per CRUD
