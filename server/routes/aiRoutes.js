const express = require('express');
const { generateCaption } = require('../controllers/aiController');

const router = express.Router();

router.post('/generate-caption', generateCaption);

module.exports = router;