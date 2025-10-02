const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: "University" },
  program: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending",
  },
  submittedAt: Date,
  updatedAt: { type: Date, default: Date.now },
  progress: Number,
});

module.exports = mongoose.model("Application", ApplicationSchema);
