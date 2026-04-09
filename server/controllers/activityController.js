const Activity = require('../models/Activity');

const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .limit(10);

    return res.json({
      activities,
    });
  } catch (error) {
    console.error('Error fetching activities:', error);
    return res.json({
      activities: [],
    });
  }
};

module.exports = { getActivities };
