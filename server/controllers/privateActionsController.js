const db = require('../config/db');
const jwt = require('jsonwebtoken');

exports.getCart = (req, res) => {
    console.log('Getting cart');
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

    jwt.verify(token, 'YOUR_JWT_SECRET', (err, decoded) => {
        if (err) {
            console.log('Failed to authenticate token');
            return res.sendStatus(403);
        }

        console.log('User ID:', decoded.username);
        db.query('SELECT * FROM ordini WHERE username = ? AND comprato = 0', [decoded.username], (err, results) => {
            if (err) {
                console.error("Errore nella query di selezione degli ordini");
                return res.status(500).send(err);
            }

            if (results.length === 0) {
                return res.status(404).json({message: 'No orders found for this user'});
            }

            // Get product details for each product in the cart
            const productIds = orders.map(order => order.id);
            db.query('SELECT * FROM PRODOTTI WHERE id IN (?)', [productIds], (err, products) => {
                if (err) {
                    console.error("Errore nella query di selezione dei prodotti");
                    return res.status(500).send(err);
                }

                // Add quantity to product details
                products.forEach(product => {
                    const order = orders.find(order => order.id === product.id);
                    product.quantita = order ? order.quantita : 0;
                });

                res.status(200).json(products);
            });


            //res.status(200).json({message: 'Orders retrieved successfully', orders: results});
        });
    });
};

