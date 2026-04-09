const express = require('express');
const { getAllNotifications } = require('../controllers/notificationController');

const router = express.Router();

router.get('/all', getAllNotifications);

module.exports = router;
