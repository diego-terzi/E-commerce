const express = require('express');
const { getProductsFiltered, getProductById, addProductToCart } = require('../controllers/productsController');
const { register, login, verifyToken } = require('../controllers/usersController');
const { getCart, updateQuantityCart, purchaseCart, removeProductFromCart } = require('../controllers/cartController');
//const { generateAccessToken, capturePayment } = require('../controllers/paypalController');  //metodi paypal abbandonati

const router = express.Router();

router.route('/products').get(getProductsFiltered)
router.route('/product/:id').get(getProductById)
router.route('/register').post(register)
router.route('/login').post(login)
router.route('/cart').post(getCart)
router.route('/cart/update').post(updateQuantityCart)
router.route('/cart/add').post(addProductToCart)
router.route('/purchaseCart').post(purchaseCart)
router.route('/verifyToken').post(verifyToken)
router.route('/cart/remove').post(removeProductFromCart)

module.exports = router;