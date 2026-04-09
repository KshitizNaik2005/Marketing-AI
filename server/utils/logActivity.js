const Activity = require('../models/Activity');

const logActivity = async (action, entity, entityId) => {
  try {
    await Activity.create({
      action,
      entity,
      entityId,
    });
  } catch (error) {
    console.error('Error logging activity:', error);
  }
};

module.exports = { logActivity };
