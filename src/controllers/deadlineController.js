const Deadline = require("../models/Deadline");

// Get all upcoming deadlines for logged in user
exports.getDeadlines = async (req, res) => {
  try {
    // Fetch deadlines sorted by date ascending
    const deadlines = await Deadline.find({ userId: req.user.id }).sort({
      date: 1,
    });
    res.json(deadlines);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Create new deadline/reminder
exports.createDeadline = async (req, res) => {
  try {
    const { applicationId, date, type, description } = req.body;
    if (!date || !type)
      return res.status(400).json({ message: "Date and type are required" });

    const newDeadline = new Deadline({
      userId: req.user.id,
      applicationId: applicationId || null,
      date,
      type,
      description,
    });

    await newDeadline.save();
    res.status(201).json(newDeadline);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
