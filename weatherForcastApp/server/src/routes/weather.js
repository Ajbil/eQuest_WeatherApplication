const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

// Route to get weather by city name
router.get('/search', weatherController.search);

module.exports = router;