const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Route imports
const productRoutes = require('./routes/products');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
//app.use(express.static('C:/Users/ASUS/Desktop/E-commerce/client/src/Immagini'));


// Routes
// tutte le richieste che iniziano con "/" saranno gestite dal router products
// (credo intenda products.js)
// in realtà secondo me sto dando come path relativo / a cui products aggiungerà suoi path
app.use('/', productRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
