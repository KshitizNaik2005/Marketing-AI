const Post = require('../models/Post');
const { logActivity } = require('../utils/logActivity');
const { predictBestTime, predictEngagement } = require('../services/mlService');

const createPost = async (req, res) => {
  try {
    const { caption, platform, scheduleDate } = req.body;

    if (!caption || caption.trim() === '') {
      return res.status(400).json({
        error: 'Caption is required',
      });
    }

    if (!platform || platform.trim() === '') {
      return res.status(400).json({
        error: 'Platform is required',
      });
    }

    // Fetch previous posts for ML prediction
    const previousPosts = await Post.find();
    const posts = previousPosts.map(p => ({
      platform: p.platform,
      timestamp: p.createdAt.toISOString()
    }));

    // Get best time predictions
    const bestTimes = await predictBestTime(posts);
    const bestTime = bestTimes[platform] || "18:00";

    // Generate smart schedule suggestion
    let suggestedDateTime = "Today at 18:00"; // fallback
    try {
      const now = new Date();
      const [hours, minutes] = bestTime.split(':').map(Number);
      const recommendedDateTime = new Date(now);
      recommendedDateTime.setHours(hours, minutes, 0, 0);

      if (recommendedDateTime <= now) {
        // Time already passed today, schedule for tomorrow
        recommendedDateTime.setDate(recommendedDateTime.getDate() + 1);
        suggestedDateTime = `Tomorrow at ${bestTime}`;
      } else {
        suggestedDateTime = `Today at ${bestTime}`;
      }
    } catch (error) {
      console.error("Error calculating suggested time:", error);
      suggestedDateTime = "Today at 18:00";
    }

    // Get engagement score prediction
    let engagementScore = 70; // fallback
    try {
      const [hours] = bestTime.split(':').map(Number);
      engagementScore = await predictEngagement(platform, hours);
    } catch (error) {
      console.error("Error predicting engagement:", error);
      engagementScore = 70;
    }

    const savedPost = await Post.create({
      caption: caption.trim(),
      platform: platform.trim(),
      scheduleDate,
      recommendedTime: bestTime,
    });

    await logActivity('Post Created', 'Post', savedPost._id);

    return res.status(201).json({
      message: 'Post created successfully',
      post: savedPost,
      bestTime,
      suggestedDateTime,
      engagementScore,
    });
  } catch (error) {
    console.error('Error creating post:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    return res.json({ posts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({
        error: 'Post not found',
      });
    }

    await logActivity('Post Deleted', 'Post', deletedPost._id);

    return res.json({
      message: 'Post deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting post:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { caption, platform, scheduleDate } = req.body;

    if (!caption || caption.trim() === '') {
      return res.status(400).json({
        error: 'Caption is required',
      });
    }

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      {
        caption: caption.trim(),
        platform,
        scheduleDate,
      },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(404).json({
        error: 'Post not found',
      });
    }

    return res.json({
      message: 'Post updated successfully',
      post: updatedPost,
    });
  } catch (error) {
    console.error('Error updating post:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createPost, getAllPosts, deletePost, updatePost };