const express = require('express');
const { getProductsFiltered, getProductById } = require('../controllers/productsController');
const { register, login } = require('../controllers/usersController');
const { getCart, updateQuantityCart } = require('../controllers/cartController');

const router = express.Router();

//Configura il router per rispondere alle richieste GET al percorso "/" con la funzione getProducts
//in teoria usa post per aggiornare il db, get per leggerne i dati
router.route('/api/products').get(getProductsFiltered)
router.route('/api/products/:id').get(getProductById)
//router.route('/api/meanRatings').get(getRatings)
router.route('/api/register').post(register)
router.route('/api/login').post(login)
router.route('/api/cart').post(getCart)  //non si sa perche ci vuole post
router.route('/api/cart/update').post(updateQuantityCart)

module.exports = router;