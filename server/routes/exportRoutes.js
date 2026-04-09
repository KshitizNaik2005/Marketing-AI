const express = require('express');
const { exportPostsCSV, exportCampaignsCSV } = require('../controllers/exportController');

const router = express.Router();

router.get('/posts', exportPostsCSV);
router.get('/campaigns', exportCampaignsCSV);

module.exports = router;
