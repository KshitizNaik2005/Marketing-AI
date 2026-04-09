const Campaign = require('../models/Campaign');

const updateCampaignStatuses = async () => {
  try {
    const now = new Date();
    const campaigns = await Campaign.find();

    for (const campaign of campaigns) {
      let newStatus = campaign.status;

      if (campaign.startDate && campaign.endDate) {
        if (campaign.startDate > now) {
          newStatus = 'Scheduled';
        } else if (
          campaign.startDate <= now &&
          campaign.endDate >= now
        ) {
          newStatus = 'Active';
        } else if (campaign.endDate < now) {
          newStatus = 'Completed';
        }
      }

      if (newStatus !== campaign.status) {
        campaign.status = newStatus;
        await campaign.save();
      }
    }
  } catch (error) {
    console.error('Error updating campaign statuses:', error);
  }
};

module.exports = { updateCampaignStatuses };
