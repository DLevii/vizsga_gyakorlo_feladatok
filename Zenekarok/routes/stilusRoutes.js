const express = require('express');
const router = express.Router();
const { osszesStilus } = require('../controllers/stilusController');

router.get('/stilus', osszesStilus);

module.exports = router;
