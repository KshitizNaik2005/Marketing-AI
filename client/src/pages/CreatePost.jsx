import { useState } from "react";
import "../styles/CreatePost.css";
import { Sparkles, Calendar, Send } from "lucide-react";
import { generateCaption } from '../services/aiService';
import { createPost } from '../services/postService';
import { PostSchema } from "../utils/validationSchemas";
import { showSuccess, showError } from "../utils/showToast";

function CreatePost() {
  const [caption, setCaption] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [scheduleDate, setScheduleDate] = useState("");
  const [recommendedTime, setRecommendedTime] = useState("");
  const [suggestedDateTime, setSuggestedDateTime] = useState("");
  const [engagementScore, setEngagementScore] = useState(null);

  const charLimit = 280;

  const handleGenerateAI = async () => {
    try {
      const idea = caption || "marketing idea";
      const response = await generateCaption({ platform, idea });
      setCaption(response.caption);
    } catch (error) {
      showError('Failed to generate caption with AI');
    }
  };

  const handlePublishPost = async () => {
    const postData = { caption, platform, scheduleDate };

    try {
      await PostSchema.validate(postData, { abortEarly: false });
    } catch (validationError) {
      const errorMessage = validationError.errors[0] || "Validation failed";
      showError(errorMessage);
      return;
    }

    try {
      const result = await createPost(postData);
      showSuccess('Post saved successfully!');
      setCaption('');
      setScheduleDate('');
      setRecommendedTime(result.bestTime || "18:00");
      setSuggestedDateTime(result.suggestedDateTime || "Today at 18:00");
      setEngagementScore(result.engagementScore || 70);
    } catch (error) {
      showError('Failed to save post');
    }
  };

  return (
    <div className="createpost-page">

      {/* Glow Orbs */}
      <div className="createpost-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>

      <h2 className="createpost-title">
        Create <span className="text-gradient">New Post</span>
      </h2>

      <div className="createpost-container">

        {/* LEFT SIDE */}
        <div className="createpost-card glass-effect">

          <label className="createpost-label">Caption</label>

          <textarea
            className="createpost-textarea"
            placeholder="Write your caption or generate with AI..."
            value={caption}
            maxLength={charLimit}
            onChange={(e) => setCaption(e.target.value)}
          />

          <div className="char-counter">
            {caption.length}/{charLimit}
          </div>

          <button className="createpost-ai-btn" onClick={handleGenerateAI}>
            <Sparkles size={16} /> Generate with AI
          </button>

          <div className="createpost-row">
            <div>
              <label className="createpost-label">Platform</label>
              <select
                className="createpost-select"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              >
                <option>Instagram</option>
                <option>Facebook</option>
                <option>Twitter</option>
                <option>LinkedIn</option>
              </select>
            </div>

            <div>
              <label className="createpost-label">Schedule Date</label>
              <input
                type="date"
                className="createpost-input"
                value={scheduleDate}
                onChange={(e) => setScheduleDate(e.target.value)}
              />
            </div>
          </div>

          <button className="createpost-publish-btn" onClick={handlePublishPost}>
            <Send size={16} /> Publish Post
          </button>

          {recommendedTime && (
            <div className="recommended-time">
              Recommended Posting Time: <strong>{recommendedTime}</strong>
            </div>
          )}

          {suggestedDateTime && (
            <div className="suggested-schedule">
              Suggested Posting Schedule: <strong>{suggestedDateTime}</strong>
            </div>
          )}

          {engagementScore !== null && (
            <div className="engagement-score">
              Predicted Engagement Score: <strong>{engagementScore}%</strong>
            </div>
          )}

        </div>

        {/* RIGHT SIDE - PREVIEW */}
        <div className="createpost-preview glass-effect">
          <h3 className="preview-title">Live Preview</h3>

          <div className="preview-card">
            <div className="preview-platform">{platform}</div>

            <p className="preview-text">
              {caption || "Your post preview will appear here..."}
            </p>

            {scheduleDate && (
              <div className="preview-date">
                <Calendar size={14} />
                Scheduled for {scheduleDate}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default CreatePost;