const Settings = require("../models/Settings");

// Get user settings
exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne({ userId: req.user.id });
    if (!settings) {
      // If settings don't exist, create default one
      settings = new Settings({ userId: req.user.id });
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update user settings
exports.updateSettings = async (req, res) => {
  try {
    const { notificationPreferences, reminderDays } = req.body;
    let settings = await Settings.findOne({ userId: req.user.id });
    if (!settings) {
      settings = new Settings({ userId: req.user.id });
    }
    if (notificationPreferences)
      settings.notificationPreferences = notificationPreferences;
    if (reminderDays !== undefined) settings.reminderDays = reminderDays;
    settings.updatedAt = new Date();

    await settings.save();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
