//questo file contiene i metodi di interazione col database
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//tutti i prodotti filtrati e con valutazione media
exports.getProductsFiltered = (req, res) => {
    const categoria = req.query.categoria;
    const priceRange = req.query.costo;
    let minPrice, maxPrice;

    if (priceRange) {
        [minPrice, maxPrice] = priceRange.split(':');
    }

    let query = "SELECT * FROM PRODOTTI";
    let queryParams = [];

    if (categoria) {
        query += " WHERE categoria = ?";
        queryParams.push(categoria);
    }

    if (minPrice && maxPrice) {
        //prende la prima se c era una categoria se no la seconda
        query += categoria ? " AND costo BETWEEN ? AND ?" : " WHERE costo BETWEEN ? AND ?";
        queryParams.push(minPrice, maxPrice);
    }

    db.query(query, queryParams, (err, products) => {
        if (err) {
            res.status(500).send(err);
        } else {
            db.query('SELECT * FROM RATINGS', (err, valutazioni) => {
                if (err) {
                    res.status(500).send(err);
                } else {
                    const ratingSums = {};
                    const ratingCounts = {};

                    valutazioni.forEach(rating => {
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

//poi togli Improved e elimina l'altra funzione      AL MOMENTO INUTILIZZATAAAAAAAAAA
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

//restituisce un array numeroValutazioni[id][valutazione] e ogni valore restituisce il conteggio
exports.getRatings = (req, res) => {
    db.query("SELECT * FROM RATINGS", (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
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

//registra utente
exports.register = (req, res) => {
    const { username, password, nome, cognome, address, email } = req.body;

    db.query('SELECT username FROM UTENTI WHERE username = ?', [username], async (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }

        if (results.length > 0) {
            return res.status(409).send('This username is already in use');
        }

        const hashedPassword = await bcrypt.hash(password, 10); //(pw + n_rounds) tipo

        db.query('INSERT INTO UTENTI SET ?', { username: username, password: hashedPassword, nome: nome, cognome: cognome, address: address, email: email, permesso: 0 }, (err, results) => {
            if (err) {
                return res.status(500).send(err);
            }

            res.status(201).send('User registered');
        });
    });
};

//autentifica utente
exports.login = (req, res) => {
    const { username, password } = req.body;

    db.query('SELECT * FROM USERS WHERE username = ?', [username], async (err, results) => {
        if (err || results.length === 0 || !(await bcrypt.compare(password, results[0].password))) {
            return res.status(401).send('Username or password is incorrect');
        }

        //IL SEGRETO dovrebbe essere una session key complessa
        const token = jwt.sign({ id: results[0].id }, 'YOUR_JWT_SECRET', { expiresIn: '1h' });

        res.status(200).json({ token });
    });
};