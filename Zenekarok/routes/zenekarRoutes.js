const express = require('express');
const router = express.Router();
const { osszesZenekar, ujZenekar } = require('../controllers/zenekarController');

router.get('/zenekar', osszesZenekar);
router.post('/ujzenekar', ujZenekar);

module.exports = router;
