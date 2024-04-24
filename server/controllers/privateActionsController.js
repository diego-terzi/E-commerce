//questo file contiene i metodi di interazione col database riguardanti gli utenti registrati
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.getCart = (req, res) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (token == null) return res.sendStatus(401);
    
    jwt.verify(token, 'YOUR_JWT_SECRET', (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });

    db.query('SELECT * FROM ordini WHERE username = ? AND comprato = 0', [user], (err, results) => {
        if (err) {
            console.error("Errore nella query di selezione degli ordini");
            return res.status(500).send(err);
        }

        if (results.length === 0) {
            return res.status(404).json({message: 'No orders found for this user'});
        }

        res.status(200).json({message: 'Orders retrieved successfully', orders: results});
    });
};