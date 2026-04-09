const express = require('express');
const { getActivities } = require('../controllers/activityController');

const router = express.Router();

router.get('/all', getActivities);

module.exports = router;
