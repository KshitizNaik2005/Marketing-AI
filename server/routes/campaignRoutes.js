const express = require('express');
const { createCampaign, getAllCampaigns } = require('../controllers/campaignController');

const router = express.Router();

router.post('/create', createCampaign);
router.get('/all', getAllCampaigns);

module.exports = router;
