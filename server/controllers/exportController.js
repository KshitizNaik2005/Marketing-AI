const { Parser } = require('json2csv');
const Post = require('../models/Post');
const Campaign = require('../models/Campaign');

const exportPostsCSV = async (req, res) => {
  try {
    const posts = await Post.find();
    const fields = ['caption', 'platform', 'scheduleDate', 'createdAt'];
    const parser = new Parser({ fields });
    const csvData = parser.parse(posts || []);

    res.header('Content-Type', 'text/csv');
    res.attachment('posts.csv');
    return res.send(csvData);
  } catch (error) {
    console.error('Error exporting posts CSV:', error);
    res.header('Content-Type', 'text/csv');
    res.attachment('posts.csv');
    return res.send('caption,platform,scheduleDate,createdAt\n');
  }
};

const exportCampaignsCSV = async (req, res) => {
  try {
    const campaigns = await Campaign.find();
    const fields = ['name', 'description', 'status', 'startDate', 'endDate', 'createdAt'];
    const parser = new Parser({ fields });
    const csvData = parser.parse(campaigns || []);

    res.header('Content-Type', 'text/csv');
    res.attachment('campaigns.csv');
    return res.send(csvData);
  } catch (error) {
    console.error('Error exporting campaigns CSV:', error);
    res.header('Content-Type', 'text/csv');
    res.attachment('campaigns.csv');
    return res.send('name,description,status,startDate,endDate,createdAt\n');
  }
};

module.exports = { exportPostsCSV, exportCampaignsCSV };
