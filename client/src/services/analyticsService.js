import API from './base.js';

export const getAnalyticsSummary = async () => {
  try {
    const response = await API.get('/analytics/summary');
    return response.data;
  } catch (error) {
    console.error('Analytics fetch failed:', error);
    return {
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
    };
  }
};
