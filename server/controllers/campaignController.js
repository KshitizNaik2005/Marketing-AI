const Campaign = require('../models/Campaign');
const { logActivity } = require('../utils/logActivity');

const createCampaign = async (req, res) => {
  try {
    const { name, description, posts, startDate, endDate } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({
        error: 'Campaign name required',
      });
    }

    const campaign = await Campaign.create({
      name: name.trim(),
      description,
      posts,
      startDate,
      endDate: endDate || startDate,
    });

    await logActivity('Campaign Created', 'Campaign', campaign._id);

    return res.status(201).json({
      message: 'Campaign created successfully',
      campaign,
    });
  } catch (error) {
    console.error('Error creating campaign:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

const getAllCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find()
      .populate('posts')
      .sort({ createdAt: -1 });

    return res.json({
      campaigns,
    });
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createCampaign, getAllCampaigns };
