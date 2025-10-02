const mongoose = require("mongoose");

const DocumentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Application",
    required: false,
  },
  type: { type: String, required: true }, // e.g., 'pdf', 'doc'
  url: { type: String, required: true }, // file location URL/path
  uploadedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Document", DocumentSchema);
