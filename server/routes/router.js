const express = require('express');
const { getProductsFiltered, getRatings } = require('../controllers/productController');
const { register, login } = require('../controllers/userController');

const router = express.Router();

//Configura il router per rispondere alle richieste GET al percorso "/" con la funzione getProducts
router.route('/api/products').get(getProductsFiltered)//.post(createProduct);
router.route('/api/meanRatings').get(getRatings)
router.route('/api/register').get(register)
router.route('/api/login').get(login)
//router.route('/:id').get(getProductById).put(updateProduct).delete(deleteProduct);

module.exports = router;