const Payment = require("../models/Payment");

// Get payment history for logged-in user
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(payments);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Initiate a new payment (basic creation, real payment gateway integration needed for production)
exports.initiatePayment = async (req, res) => {
  try {
    const { applicationId, amount, method } = req.body;
    if (!applicationId || !amount || !method) {
      return res
        .status(400)
        .json({ message: "applicationId, amount, and method are required" });
    }

    const payment = new Payment({
      userId: req.user.id,
      applicationId,
      amount,
      method,
      status: "pending",
    });

    await payment.save();

    // Here you can integrate payment gateway logic (e.g., Stripe, Razorpay) and update status accordingly

    res.status(201).json(payment);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
