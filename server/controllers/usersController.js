//questo file contiene i metodi di interazione col database riguardanti gli utenti
const db = require('../config/db');
//const bcrypt = require('bcrypt');
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();
const { JWT_SECRET } = process.env;

//registra utente
exports.register = (req, res) => {
    const { username, password, nome, cognome, address, mail } = req.body;
    console.log("Register function started");
    db.query('SELECT username FROM UTENTI WHERE username = ?', [username], async (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }

        if (results.length > 0) {
            return res.status(409).json({message:'Register failed, username already exists'});
        }

        //const hashedPassword = await bcrypt.hash(password, 10); //(pw + n_rounds) tipo
        const hashedPassword = await argon2.hash(password);
        db.query('INSERT INTO UTENTI SET ?', { username: username, password: hashedPassword, nome: nome, cognome: cognome, address: address, mail: mail, permesso: 0 }, (err, results) => {
            if (err) {
                console.error("errore nella query di inserimento utente");
                return res.status(500).send(err);
            }
            console.log("utente inserito");
            const token = jwt.sign({ username: username, permesso: 0 }, JWT_SECRET, { expiresIn: '5h' });
            res.status(200).json({ token, username: username});
        });
    });
};

//autentifica utente
exports.login = (req, res) => {
    const { mail, password } = req.body;
    console.log("Login function started");
    db.query('SELECT * FROM UTENTI WHERE mail = ?', [mail], async (err, results) => {
        /*if (err || results.length === 0 || !(password === results[0].password)) {
            console.log("errore nel login");
            return res.status(401).json({message:'mail or password is incorrect'});
        }*/

        if (err || results.length === 0) {
            console.log("errore nel login");
            return res.status(401).json({message:'mail or password is incorrect'});
        }

        const match = await argon2.verify(results[0].password, password); // Compare password with hash
        if (!match) {
            console.log("errore nel login");
            return res.status(401).json({message:'mail or password is incorrect'});
        }

        //IL SEGRETO dovrebbe essere una session key complessa
        console.log("login per", results[0].username);
        const token = jwt.sign({ username: results[0].username, permesso: results[0].permesso }, JWT_SECRET, { expiresIn: '5h' });

        console.log("utente autorizzato, mando il token e l'username:", results[0].username);
        res.status(200).json({ token, username: results[0].username });
    });
};

//verifica se la sessione sia scaduta
exports.verifyToken = (req, res) => {
    const token = req.body.token;
    if (!token) {
        return res.status(401).json({ valid: false, message: 'No token provided.' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log("sessine invalida");  //debug
            return res.status(500).json({ valid: false, message: 'Failed to authenticate token.' });
        }

        // Se la verifica ha successo, restituisci un risultato positivo
        console.log("sessine valida");  //debug
        res.json({ valid: true });
    });
};