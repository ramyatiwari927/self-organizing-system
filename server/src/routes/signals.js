const express = require('express');
const { createSignal, getSignals, getAnalytics } = require('../controllers/signalsController');

const router = express.Router();

router.post('/', createSignal);
router.get('/', getSignals);
router.get('/analytics', getAnalytics);

module.exports = router;

