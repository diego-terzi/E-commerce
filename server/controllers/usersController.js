//questo file contiene i metodi di interazione col database riguardanti gli utenti
const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();
const { MAIL, PASSWORD, JWT_SECRET } = process.env;

//registra utente
exports.register = async (req, res) => {
    const { username, password, nome, cognome, address, mail } = req.body;
    console.log("Register function started");
    db.query('SELECT username FROM UTENTI WHERE username = ?', [username], async (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }

        if (results.length > 0) {
            return res.status(409).json({message:'Register failed, username already exists'});
        }

        const hashedPassword = await bcrypt.hash(password, 10); //(pw + n_rounds) tipo
        console.log("hashed password:", hashedPassword);
        db.query('INSERT INTO UTENTI SET ?', { username: username, password: hashedPassword, nome: nome, cognome: cognome, address: address, mail: mail, permesso: 0 }, async (err, results) => {
            if (err) {
                console.error("errore nella query di inserimento utente");
                return res.status(500).send(err);
            }
            console.log("utente inserito");
            const token = jwt.sign({ username: username, permesso: 0 }, JWT_SECRET, { expiresIn: '5h' });

            //mando mail di conferma
            const user = await db.query('SELECT mail FROM utenti WHERE username = ?', [username]);
            if (user.length === 0) {
                console.log('No user found with the given username', username);
                return res.status(404).send('No user found with the given username');
            }
            const userEmail = mail;
            
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                host: 'smtp.gmail.com',
                port: 587,
                secure: false,
                auth: {  //recuperate da .env
                    user: MAIL,
                    pass: PASSWORD
                }
            });
            
            const mailOptions = {
                from: 'assistance.interrupt21h@gmail.com',
                to: userEmail,
                subject: 'Benvenuto su Interrupt21h!',
                html: `
                    <h1>Ciao ${username},</h1>
                    <p>Benvenuto su Interrupt21h! Siamo felici che tu ti sia unito a noi.</p>
                    <p>Ora puoi iniziare a esplorare e acquistare i nostri prodotti.</p>
                    <p>Se hai bisogno di assistenza, non esitare a contattarci.</p>
                    <p>Ti auguriamo una buona giornata!</p>
                    <p><strong>Il team di Interrupt21h</strong></p>
                `
            };
            
            transporter.sendMail(mailOptions, (err, info) => {
                if (err) {
                    console.log(err);
                } else {
                    console.log('Email sent: ' + info.response);
                }
            });


            res.status(200).json({ token, username: username});
        });
    });
};

//autentifica utente
exports.login = (req, res) => {
    const { mail, password } = req.body;
    console.log("Login function started");
    db.query('SELECT * FROM UTENTI WHERE mail = ?', [mail], async (err, results) => {
        if (err || results.length === 0) {
            console.log("errore nel login a");
            return res.status(401).json({message:'mail not found'});
        }
        const match = await bcrypt.compare(password, results[0].password);
        if (!match) {
            console.log("errore nel login b");
            return res.status(401).json({message:'mail or password is incorrect'});
        }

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