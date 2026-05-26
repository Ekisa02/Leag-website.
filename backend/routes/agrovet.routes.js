const express = require('express');
const router = express.Router();
const { getNearbyAgrovets } = require('../controllers/agrovet.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.get('/', verifyToken, getNearbyAgrovets);

module.exports = router;
