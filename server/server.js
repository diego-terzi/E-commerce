const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const router = require('./routes/router');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// tutte le richieste che iniziano con "/" saranno gestite dal router
// in realtà secondo me sto dando come path relativo / a cui router.js aggiungerà i suoi path
app.use('/', router);  //TESTA API QUA

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
