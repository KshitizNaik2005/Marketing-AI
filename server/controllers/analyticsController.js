const Post = require('../models/Post');
const Campaign = require('../models/Campaign');

const getAnalyticsSummary = async (req, res) => {
  try {
    const totalPosts = await Post.countDocuments();
    const totalCampaigns = await Campaign.countDocuments();
    const activeCampaigns = await Campaign.countDocuments({
      status: 'Active',
    });
    const completedCampaigns = await Campaign.countDocuments({
      status: 'Completed',
    });

    const instagramPosts = await Post.countDocuments({
      platform: 'Instagram',
    });
    const facebookPosts = await Post.countDocuments({
      platform: 'Facebook',
    });
    const twitterPosts = await Post.countDocuments({
      platform: 'Twitter',
    });
    const linkedinPosts = await Post.countDocuments({
      platform: 'LinkedIn',
    });

    return res.json({
      totalPosts,
      totalCampaigns,
      activeCampaigns,
      completedCampaigns,
      platformStats: {
        Instagram: instagramPosts,
        Facebook: facebookPosts,
        Twitter: twitterPosts,
        LinkedIn: linkedinPosts,
      },
    });
  } catch (error) {
    console.error('Error fetching analytics summary:', error);

    return res.json({
      totalPosts: 0,
      totalCampaigns: 0,
      activeCampaigns: 0,
      completedCampaigns: 0,
      platformStats: {
        Instagram: 0,
        Facebook: 0,
        Twitter: 0,
        LinkedIn: 0,
      },
    });
  }
};

module.exports = { getAnalyticsSummary };
