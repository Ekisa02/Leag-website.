const express = require('express');
const router = express.Router();
const { analyzeImage } = require('../controllers/analyze.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.post('/', verifyToken, analyzeImage);

module.exports = router;
