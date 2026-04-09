const Notification = require('../models/Notification');

const getAllNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .populate('campaign')
      .sort({ createdAt: -1 });

    return res.json({
      notifications,
    });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return res.json({
      notifications: [],
    });
  }
};

module.exports = { getAllNotifications };
