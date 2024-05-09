//questo file contiene i metodi di interazione con paypal 
const db = require('../config/db');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

import axios from "axios";
import { config } from "dotenv";

config(); // load environment variables from . env file
const { CLIENT_ID, APP_SECRET } = process.env;
const base = "https://api-m/.sandbox.paypal.com";

// test route
/*
app.get("/test", async (req, res) => {
    const data = await generateAccessToken();
    console.log(data);
    res.json(data);
});*/


//crea un ordine pp, lo manda a paypal e inoltra la risposta a chi ha fatto la richiesta
exports.create_order = function(req, res) {
    const order_data_json = {  //questo è il json che paypal si aspetta
        'intent': req.body.intent.toUpperCase(),
        'purchase_units': [{
            'amount': {
                'currency_code': "USD",
                'value': '100.00'
            }
        }]
    };
    const data = JSON.stringify(order_data_json);  //lo trasformo in stringa
    generateAccessToken((error, accessToken) => {
        if (error) {
            res.status(500).json({ error: 'Failed to generate access token' });
            return;
        }
        axios.post(`${base}/v2/checkout/orders`, data, {  //faccio la post a pp
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
                'PayPal-Request-Id': uuidv4()
            }
        })
        .then(response => res.json(response.data))  //se va tutto bene mando la risposta
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: 'Failed to create order' });
        });
    });
};

exports.complete_order = function(req, res) {
    generateAccessToken((error, accessToken) => {
        if (error) {
            res.status(500).json({ error: 'Failed to generate access token' });
            return;
        }
        axios.post(`${base}/v2/checkout/orders/${req.body.order_id}/${req.body.intent}`, {}, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            }
        })
        .then(response => res.json(response.data))
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: 'Failed to complete order' });
        });
    });
};




//questa accetta un orderId e fa il capture del pagamento su pp
/*export async function capturePayment(orderId) {
    const accessToken = await generateAccessToken();
    const url = `${base}/v2/checkout/orders/${orderId}/capture`;
    const response = await axios.post(url, {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
    });
    const data = response.data;
    console.log(data);
    return data;
}*/
exports.capturePayment = function(req, res) {
    const orderId = req.body.orderId;
    generateAccessToken((error, accessToken) => {
        if (error) {
            res.status(500).json({ error: 'Failed to generate access token' });
            return;
        }
        const url = `${base}/v2/checkout/orders/${orderId}/capture`;
        axios.post(url, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${accessToken}`,
            },
        })
        .then(response => {
            const data = response.data;
            console.log(data);
            res.json(data);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({ error: 'Failed to capture payment' });
        });
    });
}

/*
async function generateAccessToken() {
    const response = await axios({
        url: `${base}/v1/oauth2/token`,
        method: "post",
        data: {
            grant_type: "client_credentials"
        },
        auth: {
            username: CLIENT_ID,
            password: APP_SECRET,
        },
    });
    return response.data;
}*/

//CREDO NON SERVIRà EXPORTS
//questa mi logga dentro pp come ecommerce
exports.generateAccessToken = function(req, res) {
    axios({
        url: `${base}/v1/oauth2/token`,
        method: "post",
        data: {
            grant_type: "client_credentials"
        },
        auth: {
            username: CLIENT_ID,
            password: APP_SECRET,
        },
    })
    .then(response => {
        const data = response.data;
        console.log(data);
        res.json(data);
    })
    .catch(error => {
        console.error(error);
        res.status(500).json({ error: 'Failed to generate access token' });
    });
}