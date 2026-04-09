const axios = require("axios");

const predictBestTime = async (posts) => {
   try {
      const response = await axios.post(
         "http://localhost:5001/predict-time",
         {
            posts
         }
      );

      return response.data.best_times;
   } catch (error) {
      console.error(
         "ML service error:",
         error.message
      );

      // fallback times
      return {
         "Instagram": "18:00",
         "Facebook": "20:00",
         "Twitter": "12:00",
         "LinkedIn": "09:00"
      };
   }
};

const predictEngagement = async (platform, hour) => {
   try {
      const response = await axios.post(
         "http://localhost:5001/predict-engagement",
         {
            platform,
            hour
         }
      );

      return response.data.engagement_score;
   } catch (error) {
      console.error(
         "Engagement prediction error:",
         error.message
      );

      // fallback score
      return 70;
   }
};

module.exports = {
   predictBestTime,
   predictEngagement
};