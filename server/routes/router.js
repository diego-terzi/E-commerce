const express = require('express');
const { getProductsFiltered, getRatings } = require('../controllers/productController');
const { register, login } = require('../controllers/userController');
const { getCart } = require('../controllers/privateActionsController');

const router = express.Router();

//Configura il router per rispondere alle richieste GET al percorso "/" con la funzione getProducts
router.route('/api/products').get(getProductsFiltered)//.post(createProduct);
router.route('/api/meanRatings').get(getRatings)
router.route('/api/register').post(register)
router.route('/api/login').post(login)
router.route('/api/cart').post(getCart)  //NON SO SE SIA GET

module.exports = router;