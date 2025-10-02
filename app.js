const express = require("express");
const cors = require("cors");
const db = require("./src/config/db.js");
require("dotenv").config();

// dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.BASE_URL,
    method: ["GET", "POST", "DELETE", "OPTIONS"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

db();

// Routes
app.use("/", (req, res) => {
  res.send("App Created Successfully");
});
app.use("/api/auth", require("./src/routes/authRoutes.js"));
app.use(
  "/api/dashboard/applications",
  require("./src/routes/applicationRoutes.js")
);
app.use("/api/users", require("./src/routes/userRoutes.js"));
app.use("/api/profile", require("./src/routes/questionnaireRoutes.js"));
app.use("/api/documents", require("./src/routes/documentRoutes.js"));
app.use("/api/deadlines", require("./src/routes/deadlineRoutes.js"));
app.use("/api/messages", require("./src/routes/messageRoutes.js"));
app.use("/api/payments", require("./src/routes/paymentRoutes.js"));
app.use("/api/mentorship", require("./src/routes/mentorshipRoutes.js"));
app.use("/api/search", require("./src/routes/searchRoutes.js"));
app.use("/api/settings", require("./src/routes/settingsRoutes.js"));
app.use("/api/contact", require("./src/routes/contactRoutes.js"));
app.use("/api/static", require("./src/routes/staticRoutes.js"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
