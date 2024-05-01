//questo file contiene i metodi di interazione col database per stampare liste di prodotti
const db = require('../config/db');

//tutti i prodotti filtrati e con valutazione media
exports.getProductsFiltered = (req, res) => {
    const categoria = req.query.categoria;
    const priceRange = req.query.costo;
    const sort = req.query.sort;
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

    if (sortPrice) {
        query += " ORDER BY costo " + (sortPrice === 'asc' ? 'ASC' : 'DESC');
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

exports.getProductById = (req, res) => {
    const productId = req.params.id;

    let query = "SELECT * FROM PRODOTTI WHERE id = ?";
    let queryParams = [productId];

    db.query(query, queryParams, (err, product) => {
        if (err) {
            res.status(500).send(err);
        } else {
            db.query('SELECT * FROM RATINGS WHERE id = ?', [productId], (err, ratings) => {
                if (err) {
                    res.status(500).send(err);
                } else {
                    let ratingSum = 0;
                    ratings.forEach(rating => {
                        ratingSum += rating.valutazione;
                    });

                    // Calcola la media delle valutazioni per prodotto
                    let averageRating = ratings.length ? ratingSum / ratings.length : 0;

                    // Aggiungi la media delle valutazioni ai dati del prodotto
                    if (product.length) {
                        product[0].valutazioneMedia = averageRating;
                        res.status(200).json(product[0]);
                    } else {
                        res.status(404).send({message: 'Product not found'});
                    }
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

//restituisce un array numeroValutazioni[id][valutazione] e ogni valore restituisce il conteggio    FORSE INUTILIZZATA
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