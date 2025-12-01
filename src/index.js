const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();


const orderRoutes = require('./routes/orderRoutes');


app.use(express.json());
app.use('/', orderRoutes);


const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API rodando na porta ${port}`));