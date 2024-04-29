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

        //const hashedPassword = await bcrypt.hash(password, 10); //(pw + n_rounds) tipo

        db.query('INSERT INTO UTENTI SET ?', { username: username, password: password, nome: nome, cognome: cognome, address: address, mail: mail, permesso: 0 }, (err, results) => {
            if (err) {
                console.error("errore nella query di inserimento utente");
                return res.status(500).send(err);
            }
            console.log("utente inserito");
            const token = jwt.sign({ id: username, permesso: 0 }, 'MY_JWT_SECRET', { expiresIn: '5h' });
            res.status(200).json({ token, username: username});
        });
    });
};

//autentifica utente
exports.login = (req, res) => {
    const { mail, password } = req.body;
    console.log("Login function started");
    //console.log("mail:", mail);
    //console.log("password:", password);
    db.query('SELECT * FROM UTENTI WHERE mail = ?', [mail], async (err, results) => {
        //console.log('stored mail:', results[0].mail);
        //console.log('Stored hash:', results[0].password);
        console.log('found username:', results[0].username);

        if (err || results.length === 0 || !(password === results[0].password)) {
            console.log("errore nel login");
            return res.status(401).json({message:'mail or password is incorrect'});
        }

        //IL SEGRETO dovrebbe essere una session key complessa
        const token = jwt.sign({ username: results[0].username, permesso: results[0].permesso }, 'YOUR_JWT_SECRET', { expiresIn: '5h' });

        console.log("utente autorizzato, mando il token e l'username:", results[0].username);
        res.status(200).json({ token, username: results[0].username });
    });
};