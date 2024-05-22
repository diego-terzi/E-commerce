//questo file contiene i metodi di interazione col database riguardanti il carrello
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();
const { MAIL, PASSWORD, JWT_SECRET } = process.env;

//manda il carrello dell'utente
exports.getCart = (req, res) => {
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

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log('Failed to authenticate token');
            return res.sendStatus(403);
        }

        console.log('getting cart of user ID:', decoded.username);
        console.log('sarebbe carino capire perche si avvia due volte:');
        db.query('SELECT ordini.*, prodotti.* FROM ordini INNER JOIN prodotti ON ordini.id = prodotti.id WHERE ordini.username = ? AND ordini.comprato = 0', [decoded.username], (err, results) => {
            if (err) {
                console.error("Errore nella query di selezione degli ordini");
                return res.status(500).send(err);
            }

            if (results.length === 0) {
                return res.status(404).json({message: 'No orders found for this user'});
            }

            // Get product details for each product in the cart
            const products = results.map(result => {
                return {
                    id: result.id,
                    quantita: result.quantita,
                    costo: result.costo,
                    immagine: result.immagine,
                    nome: result.nome,
                    codice: result.codice
                };
            });

            res.status(200).json(products);
        });
    });
};

//aggiorna la quantità di un prodotto nel carrello
exports.updateQuantityCart = (req, res) => {
    const { codice: codice_prodotto, quantita: quantita } = req.body;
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

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log('Failed to authenticate token');
            return res.sendStatus(403);
        }

        console.log('Updating db:', decoded.username);
        if (quantita === 0) {
            // Se la quantità è 0, rimuovi il prodotto dal db
            db.query('DELETE FROM ordini WHERE id = ? AND username = ? AND comprato = 0', [codice_prodotto, decoded.username], (err, result) => {
                if (err) {
                    console.error("Errore nella rimozione del prodotto dal carrello");
                    return res.status(500).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({message: 'No such product in the cart for this user'});
                }

                res.status(200).json({message: 'Product removed from cart successfully'});
            });
        } else {
            // Altrimenti, aggiorna la quantità del prodotto
            db.query('UPDATE ordini SET quantita = ? WHERE codice = ? AND username = ? AND comprato = 0', [quantita, codice_prodotto, decoded.username], (err, result) => {
                if (err) {
                    console.error("Errore nell'aggiornamento della quantità del prodotto nel carrello");
                    return res.status(500).send(err);
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({message: 'No such product in the cart for this user'});
                }

                res.status(200).json({message: 'Product quantity updated successfully'});
            });
        }
    });
}

//Evacua il carrello e manda una mail di conferma
exports.purchaseCart = async (req, res) => {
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

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log('Failed to authenticate token');
            return res.sendStatus(403);
        }

        console.log('Purchasing cart of user ID:', decoded.username);

        db.query('UPDATE ordini SET comprato = 1 WHERE username = ? AND comprato = 0', [decoded.username], async (err, result) => {
            if (err) {
                console.error("Errore nell'acquisto del carrello");
                return res.status(500).send(err);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({message: 'No orders found for this user'});
            }


            //mando mail di conferma
            const user = await db.query('SELECT mail FROM utenti WHERE username = ?', [decoded.username]);
            if (user.length === 0) {
                console.log('No user found with the given username', decoded.username);
                return res.status(404).send('No user found with the given username');
            }
            const userEmail = user[0].mail;
            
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
                subject: 'Carrello acquistato con successo!',
                html: `
                    <h1>Ciao ${decoded.username},</h1>
                    <p>Hai acquistato con successo i prodotti nel carrello.</p>
                    <p>Grazie per averci scelti! Siamo sempre a tua disposizione per qualsiasi necessità.</p>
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

            res.status(200).json({message: 'Cart purchased successfully'});
        });
    });
}

//rimuove un prodotto dal carrello
exports.removeProductFromCart = (req, res) => {
    const { codice: codice_ordine } = req.body;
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

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            console.log('Failed to authenticate token');
            return res.sendStatus(403);
        }

        console.log('Removing order from cart of user ID:',codice_ordine, decoded.username);
        db.query('DELETE FROM ordini WHERE codice = ? AND username = ? AND comprato = 0', [codice_ordine, decoded.username], (err, result) => {
            if (err) {
                console.error("Errore nella rimozione del prodotto dal carrello");
                return res.status(500).send(err);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({message: 'No such product in the cart for this user'});
            }

            res.status(200).json({message: 'Product removed from cart successfully'});
        });
    });
}