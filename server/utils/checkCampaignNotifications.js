const Campaign = require('../models/Campaign');
const Notification = require('../models/Notification');

const createNotificationIfMissing = async (campaignId, message) => {
  const existing = await Notification.exists({
    campaign: campaignId,
    message,
  });

  if (!existing) {
    await Notification.create({
      message,
      campaign: campaignId,
    });
  }
};

const checkCampaignNotifications = async () => {
  try {
    const now = new Date();
    const campaigns = await Campaign.find();

    for (const campaign of campaigns) {
      const startDate = campaign.startDate ? new Date(campaign.startDate) : null;
      const endDate = campaign.endDate ? new Date(campaign.endDate) : null;

      if (startDate) {
        const timeUntilStart = startDate.getTime() - now.getTime();
        const startsToday = startDate.toDateString() === now.toDateString();
        const startsWithin24Hours = timeUntilStart > 0 && timeUntilStart <= 24 * 60 * 60 * 1000;

        if (startsToday) {
          await createNotificationIfMissing(campaign._id, 'Campaign starting today');
        } else if (startsWithin24Hours) {
          await createNotificationIfMissing(campaign._id, 'Campaign starting soon');
        }
      }

      if (endDate && endDate < now) {
        await createNotificationIfMissing(campaign._id, 'Campaign completed');
      }
    }
  } catch (error) {
    console.error('Error checking campaign notifications:', error);
  }
};

module.exports = { checkCampaignNotifications };
