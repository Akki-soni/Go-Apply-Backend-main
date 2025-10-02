const Message = require("../models/Message");

// Get user's received messages
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find({ userId: req.user.id }).sort({
      sentAt: -1,
    });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Send new message from logged-in user
exports.sendMessage = async (req, res) => {
  try {
    const { userId, content } = req.body; // userId is receiver

    if (!userId || !content)
      return res.status(400).json({ message: "Receiver and content required" });

    const newMessage = new Message({
      userId: userId,
      senderId: req.user.id,
      content,
    });

    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
