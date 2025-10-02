const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Application",
    required: true,
  },
  amount: { type: Number, required: true },
  method: { type: String, required: true }, // Payment method e.g. 'credit_card', 'paypal'
  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending",
  },
  paidAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Payment", PaymentSchema);
