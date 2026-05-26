const express = require('express');
const router = express.Router();
const { getRecommendation } = require('../controllers/recommendation.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.post('/', verifyToken, getRecommendation);

module.exports = router;
