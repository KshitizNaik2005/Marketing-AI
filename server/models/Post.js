const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  caption: {
    type: String,
    required: true,
  },
  platform: {
    type: String,
    required: true,
  },
  scheduleDate: {
    type: Date,
  },
  recommendedTime: {
    type: String,
    default: '18:00',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
