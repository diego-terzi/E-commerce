const express = require('express');
const { getProductsFiltered, getRatings } = require('../controllers/productController'); // {} mettici dentro tutte le funzioni che scriverai in productController.js
const router = express.Router();

//Configura il router per rispondere alle richieste GET al percorso "/" con la funzione getProducts
router.route('/api/products').get(getProductsFiltered)//.post(createProduct);
router.route('/api/meanRatings').get(getRatings)
//router.route('/:id').get(getProductById).put(updateProduct).delete(deleteProduct);

module.exports = router;