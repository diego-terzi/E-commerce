const express = require('express');
const { getProductsFiltered, getProductById, addProductToCart } = require('../controllers/productsController');
const { register, login, verifyToken } = require('../controllers/usersController');
const { getCart, updateQuantityCart } = require('../controllers/cartController');
const { generateAccessToken, capturePayment } = require('../controllers/paypalController');

const router = express.Router();

//Configura il router per rispondere alle richieste GET al percorso "/" con la funzione getProducts
//in teoria usa post per aggiornare il db, get per leggerne i dati
router.route('/api/products').get(getProductsFiltered)
router.route('/api/product/:id').get(getProductById)
//router.route('/api/meanRatings').get(getRatings)
router.route('/api/register').post(register)
router.route('/api/login').post(login)
router.route('/api/cart').post(getCart)  //non si sa perche ci vuole post
router.route('/api/cart/update').post(updateQuantityCart)
router.route('/api/cart/add').post(addProductToCart)
router.route('/api/verifyToken').post(verifyToken)
//router.route('/api/paypal/token').post(generateAccessToken)
//router.route('/api/paypal/capture').post(capturePayment)

module.exports = router;