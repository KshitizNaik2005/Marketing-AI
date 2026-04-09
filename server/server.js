const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const connectDB = require("./config/db");
const { updateCampaignStatuses } = require("./utils/updateCampaignStatus");
const { checkCampaignNotifications } = require("./utils/checkCampaignNotifications");

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/ai", require("./routes/aiRoutes"));
app.use("/api/posts", require("./routes/postRoutes"));
app.use("/api/campaigns", require("./routes/campaignRoutes"));
app.use("/api/analytics", require("./routes/analyticsRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/export", require("./routes/exportRoutes"));
app.use("/api/activity", require("./routes/activityRoutes"));

// Auto-update campaign statuses every 1 minute
setInterval(() => {
  updateCampaignStatuses().catch((error) => {
    console.error("Auto-update campaign statuses failed:", error);
  });
}, 60000);

// Check campaign notifications every 1 minute
setInterval(() => {
  checkCampaignNotifications().catch((error) => {
    console.error("Campaign notification check failed:", error);
  });
}, 60000);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));