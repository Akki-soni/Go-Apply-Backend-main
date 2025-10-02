const Mentorship = require("../models/Mentorship");
const User = require("../models/User");

// Get all available mentors (for simplicity, all users with isMentor=true)
exports.getMentors = async (req, res) => {
  try {
    // Assuming User model has a boolean field isMentor to mark mentors
    const mentors = await User.find({ isMentor: true }).select("-passwordHash");
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Request mentorship session
exports.requestMentorship = async (req, res) => {
  try {
    const { mentorId, scheduledAt, notes } = req.body;
    if (!mentorId || !scheduledAt)
      return res
        .status(400)
        .json({ message: "mentorId and scheduledAt required" });

    const mentorshipRequest = new Mentorship({
      userId: req.user.id,
      mentorId,
      scheduledAt,
      notes,
    });

    await mentorshipRequest.save();
    res.status(201).json(mentorshipRequest);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
