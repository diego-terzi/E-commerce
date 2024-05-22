const express = require('express');
const { getProductsFiltered, getProductById, addProductToCart } = require('../controllers/productsController');
const { register, login, verifyToken } = require('../controllers/usersController');
const { getCart, updateQuantityCart, purchaseCart, removeProductFromCart } = require('../controllers/cartController');
//const { generateAccessToken, capturePayment } = require('../controllers/paypalController');

const router = express.Router();

//Configura il router per rispondere alle richieste GET al percorso "/" con la funzione getProducts
//in teoria usa post per aggiornare il db, get per leggerne i dati
router.route('/products').get(getProductsFiltered)
router.route('/product/:id').get(getProductById)
router.route('/register').post(register)
router.route('/login').post(login)
router.route('/cart').post(getCart)  //non si sa perche ci vuole post
router.route('/cart/update').post(updateQuantityCart)
router.route('/cart/add').post(addProductToCart)
router.route('/purchaseCart').post(purchaseCart)
router.route('/verifyToken').post(verifyToken)
router.route('/cart/remove').post(removeProductFromCart)

module.exports = router;