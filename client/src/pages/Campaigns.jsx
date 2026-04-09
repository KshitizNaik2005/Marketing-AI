import { useState, useEffect } from "react";
import "../styles/Campaigns.css";
import { PlusCircle, X } from "lucide-react";
import { createCampaign, getAllCampaigns } from "../services/campaignService";
import { getAllPosts } from "../services/postService";
import { CampaignSchema } from "../utils/validationSchemas";
import { showSuccess, showError } from "../utils/showToast";
import CampaignTimeline from "../components/CampaignTimeline";

function Campaigns() {
  const [campaignName, setCampaignName] = useState("");
  const [description, setDescription] = useState("");
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [campaignsData, postsData] = await Promise.all([
          getAllCampaigns(),
          getAllPosts(),
        ]);
        setCampaigns(campaignsData);
        setPosts(postsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handlePostToggle = (postId) => {
    setSelectedPosts((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const handleCreateCampaign = async () => {
    const campaignData = {
      name: campaignName,
      description,
      posts: selectedPosts,
    };

    try {
      await CampaignSchema.validate(campaignData, { abortEarly: false });
    } catch (validationError) {
      const errorMessage = validationError.errors[0] || "Validation failed";
      showError(errorMessage);
      return;
    }

    try {
      const response = await createCampaign(campaignData);

      showSuccess("Campaign created successfully");
      setCampaignName("");
      setDescription("");
      setSelectedPosts([]);
      setShowForm(false);

      const updatedCampaigns = await getAllCampaigns();
      setCampaigns(updatedCampaigns);
    } catch (error) {
      console.error("Error creating campaign:", error);
      showError("Failed to create campaign");
    }
  };

  const filteredCampaigns = campaigns.filter((campaign) => {
    const campaignNameText = campaign.name || "";
    return campaignNameText
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
  });

  return (
    <div className="campaigns-page">

      <div className="campaigns-header">
        <h2 className="campaigns-title">
          Campaign <span className="text-gradient">Management</span>
        </h2>

        <button
          className="campaigns-create-btn"
          onClick={() => setShowForm(!showForm)}
        >
          <PlusCircle size={18} /> New Campaign
        </button>
      </div>

      {showForm && (
        <div className="campaign-form-container">
          <div className="campaign-form">
            <div className="form-header">
              <h3>Create New Campaign</h3>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "20px",
                }}
              >
                ✕
              </button>
            </div>

            <div className="form-group">
              <label>Campaign Name</label>
              <input
                type="text"
                placeholder="Enter campaign name"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                placeholder="Enter campaign description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-textarea"
              />
            </div>

            <div className="form-group">
              <label>Select Posts</label>
              <div className="posts-list">
                {posts.length === 0 ? (
                  <p style={{ color: "#999" }}>No posts available. Create posts first.</p>
                ) : (
                  posts.map((post) => (
                    <div key={post._id} className="post-item">
                      <input
                        type="checkbox"
                        id={`post-${post._id}`}
                        checked={selectedPosts.includes(post._id)}
                        onChange={() => handlePostToggle(post._id)}
                      />
                      <label htmlFor={`post-${post._id}`}>
                        <strong>{post.platform}</strong> - {post.caption.slice(0, 50)}...
                      </label>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="form-actions">
              <button
                onClick={handleCreateCampaign}
                className="campaign-btn"
                style={{
                  background: "#6b46c1",
                  color: "#fff",
                  padding: "10px 20px",
                }}
              >
                Create Campaign
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="campaign-btn secondary"
                style={{
                  background: "none",
                  border: "1px solid #999",
                  padding: "10px 20px",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="campaigns-search-row" style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "24px" }}>
        <input
          type="text"
          placeholder="Search campaigns..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            flex: "1 1 320px",
            minWidth: "220px",
            padding: "12px 14px",
            borderRadius: "10px",
            border: "1px solid #d1d5db",
            background: "#f9fafb",
          }}
        />
      </div>

      <div className="campaigns-grid">
        {loading ? (
          <div style={{ gridColumn: "1/-1", padding: "20px", textAlign: "center" }}>
            Loading campaigns...
          </div>
        ) : filteredCampaigns.length === 0 ? (
          <div style={{ gridColumn: "1/-1", padding: "20px", textAlign: "center" }}>
            No matching results found.
          </div>
        ) : (
          filteredCampaigns.map((campaign) => (
            <div key={campaign._id} className="campaign-card">

              <div className="campaign-card-header">
                <h3>{campaign.name}</h3>
                <span className={`campaign-status ${(campaign.status || "Scheduled").toLowerCase()}`}>
                  {campaign.status || "Scheduled"}
                </span>
              </div>

              {campaign.description && (
                <p className="campaign-description">{campaign.description}</p>
              )}

              <div className="campaign-info">
                <p><strong>Posts:</strong> {campaign.posts?.length || 0}</p>
                {campaign.startDate && (
                  <p><strong>Start Date:</strong> {new Date(campaign.startDate).toLocaleDateString()}</p>
                )}
              </div>

              <div className="campaign-actions">
                <button className="campaign-btn">View</button>
                <button className="campaign-btn secondary">Edit</button>
              </div>

            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: "32px" }}>
        <CampaignTimeline campaigns={campaigns} />
      </div>
    </div>
  );
}

export default Campaigns;