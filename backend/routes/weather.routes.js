const express = require('express');
const router = express.Router();
const { getWeather } = require('../controllers/weather.controller');

// Weather is public so it can be shown on the landing page too
router.get('/', getWeather);

module.exports = router;
