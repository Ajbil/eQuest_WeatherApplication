require('dotenv').config();
const express = require('express');
const morgan = require('morgan');  //For logging HTT`P requests
const cors = require('cors');

const weatherRouter = require('./routes/weather');

const app = express();
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());

//cheick server running or not
app.get('/', (req, res) => {
    res.send('Welcome to the Weather Forecast API');
});

//Home route
app.use('/api/weather', weatherRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});