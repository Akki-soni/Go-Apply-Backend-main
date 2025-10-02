const mongoose = require("mongoose");

const DeadlineSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  applicationId: { type: mongoose.Schema.Types.ObjectId, ref: "Application" },
  date: { type: Date, required: true },
  type: { type: String, required: true }, // e.g. 'Submission', 'Interview', 'Payment'
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Deadline", DeadlineSchema);
