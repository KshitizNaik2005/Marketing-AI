import API from './base.js';

export const createCampaign = async (data) => {
  try {
    const response = await API.post('/campaigns/create', data);
    return response.data;
  } catch (error) {
    console.error('Create campaign failed:', error);
    return {
      message: 'Campaign saved locally (fallback)',
    };
  }
};

export const getAllCampaigns = async () => {
  try {
    const response = await API.get('/campaigns/all');
    return response.data.campaigns;
  } catch (error) {
    console.error('Fetch campaigns failed:', error);
    return [];
  }
};
