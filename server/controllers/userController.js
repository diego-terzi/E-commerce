//questo file contiene i metodi di interazione col database riguardanti gli utenti
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//registra utente
exports.register = (req, res) => {
    const { username, password, nome, cognome, address, mail } = req.body;
    console.log("Register function started");
    db.query('SELECT username FROM UTENTI WHERE username = ?', [username], async (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }

        if (results.length > 0) {
            return res.status(409).json({message:'Register failed'});
        }

        const hashedPassword = await bcrypt.hash(password, 10); //(pw + n_rounds) tipo

        db.query('INSERT INTO UTENTI SET ?', { username: username, password: hashedPassword, nome: nome, cognome: cognome, address: address, mail: mail, permesso: 0 }, (err, results) => {
            if (err) {
                console.error("errore nella query di inserimento utente");
                return res.status(500).send(err);
            }
            console.log("utente inserito");
            res.status(201).json({message: 'User registered', username: results.username});
        });
    });
};

//autentifica utente
exports.login = (req, res) => {
    const { mail, password } = req.body;
    console.log("Login function started");
    db.query('SELECT * FROM UTENTI WHERE mail = ?', [mail], async (err, results) => {
        console.log('Error:', err);
        console.log('Results:', results);
        console.log('len:', results.length);
        console.log('Stored hash:', results[0].password);
        console.log('Provided password:', password);
        console.log('hash:', await bcrypt.hash(password, 10));
        /*if (err || results.length === 0 || !(await bcrypt.compare(password, results[0].password))) {
            console.log("errore nella query di login");
            return res.status(401).json({message:'mail or password is incorrect'});
        }*/

        if (err || results.length === 0) {
            console.log("errore nella query di login");
            return res.status(401).json({message:'unexpected error'});
        } else {
            bcrypt.compare(password, results[0].password, function(err, result) {
                if (err || !result) {
                    console.log("errore nel confronto della password");
                    return res.status(401).json({message:'mail or password is incorrect'});
                } else {
                    const token = jwt.sign({ id: results[0].id }, 'YOUR_JWT_SECRET', { expiresIn: '1h' });
                    console.log("giusto");
                    return res.status(200).json({message:'User logged', username:results[0].username});
                }
            });
        }

        /*
        //IL SEGRETO dovrebbe essere una session key complessa
        const token = jwt.sign({ id: results[0].id }, 'YOUR_JWT_SECRET', { expiresIn: '1h' });

        //res.status(200).json({ token });
        console.log("giusto");

        return res.status(200).json({message:'User logged', username:results.username});
        */
    });
};