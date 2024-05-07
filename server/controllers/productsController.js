//questo file contiene i metodi di interazione col database per stampare liste di prodotti e aggiungere al carrello
const db = require('../config/db');
//const uuid = require('uuid');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const util = require('util');

//tutti i prodotti con valutazione media, eventualmente filtrati e ordinati per prezzo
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

    if (sort) {
        query += " ORDER BY costo " + (sort === 'asc' ? 'ASC' : 'DESC');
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

//manda le infroamzioni di un prodotto preciso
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

//aggiunge un prodotto al carrello
exports.addProductToCart = async (req, res) => {
    console.log('received req add product to cart')
    const productId = req.body.id;
    const quantity = req.body.quantita;
    let orderCode;
    let isUnique = false;

    //estraggo l username dal jwt
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        console.log('No authorization header');
        return res.status(401).send('No authorization header');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        console.log('No token found in the authorization header');
        return res.status(401).send('No token provided');
    }

    let username;
    try {
        const decoded = jwt.verify(token, 'MY_JWT_SECRET'); // sostituisci 'MY_JWT_SECRET' con la chiave segreta
        username = decoded.username;
    } catch (err) {
        console.log('Failed to decode the token');
        return res.status(401).send('Failed to decode the token');
    }
    //ora che l ho estratto aggiorno il db
    try {
        // Cerca un ordine esistente con lo stesso id del prodotto e non ancora acquistato
        db.query = util.promisify(db.query); // Ora db.query supporta le promesse
        try {
            console.log('cerco ', productId, username);
            let existingOrder = await db.query('SELECT * FROM ordini WHERE id = ? AND username = ? AND comprato = 0', [productId, username]);
            console.log('query fatta'); 
            //console.log(existingOrder);
            if (existingOrder.length > 0) {
                console.log('Updating the existing order');
                await db.query('UPDATE ordini SET quantita = quantita + ? WHERE id = ? AND username = ? AND comprato = 0', [quantity, productId, username]);
            } else {
                console.log('Product not found in the cart, adding a new order');
                let isUnique = false;
                let orderCode;
                while (!isUnique) {
                    orderCode = Math.floor(Math.random() * 2147483647);
                    let ret = await db.query('SELECT * FROM ordini WHERE codice = ?', [orderCode]);
                    if (ret.length == 0) {
                        isUnique = true;
                    }
                }
                await db.query('INSERT INTO ordini SET ?', { codice: orderCode, id: productId, quantita: quantity, username: username, comprato: 0 });
            }/**/
        } catch (err) {
            console.log(err);
            console.log('bug ancora presenteeeeee');   //debug
            return res.status(500).send('Database error');
        }
        console.log('Order added successfully');

        /*
        //inserire qua la parte della mail DA TOGLIERRE IN FUTURO
        const user = await db.query('SELECT mail FROM utenti WHERE username = ?', [username]);
        if (user.length === 0) {
            console.log('No user found with the given username');
            return res.status(404).send('No user found with the given username');
        }
        const userEmail = user[0].mail;
        
        const transporter = nodemailer.createTransport({
            service: 'gmail', // sostituisci con il tuo provider di email
            auth: {
                user: 'assistance.interrupt21h@gmail.com', // sostituisci con la tua email
                pass: 'MatteoDiego' // sostituisci con la tua password
            }
        });

        const mailOptions = {
            from: 'assistance.interrupt21h@gmail.com', // sostituisci con la tua email
            to: userEmail, // l'email dell'utente
            subject: 'Conferma aggiunta al carrello',
            text: `Ciao ${username}, hai aggiunto ${productId} al carrello in quantità ${quantity}. Grazie per averci scelti!`
        };

        transporter.sendMail(mailOptions, (err, info) => {
            if (err) {
                console.log(err);
            } else {
                console.log('Email sent: ' + info.response);
            }
        });
        //mail inviata
        */

        res.status(200).json({ message: 'Order updated successfully' });
    } catch (err) {
        console.log('Failed to add the product to the cart');
        res.status(500).send(err);
    }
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