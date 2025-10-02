const Application = require("../models/Application");

// Get all applications for logged-in user
exports.getApplications = async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.user.id });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Create new application
exports.createApplication = async (req, res) => {
  try {
    const newApp = new Application({ ...req.body, userId: req.user.id });
    await newApp.save();
    res.status(201).json(newApp);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get application by ID
exports.getApplicationById = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app || app.userId.toString() !== req.user.id)
      return res
        .status(404)
        .json({ message: "Application not found or unauthorized" });
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update application by ID
exports.updateApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app || app.userId.toString() !== req.user.id)
      return res
        .status(404)
        .json({ message: "Application not found or unauthorized" });
    Object.assign(app, req.body, { updatedAt: new Date() });
    await app.save();
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Delete application by ID
exports.deleteApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app || app.userId.toString() !== req.user.id)
      return res
        .status(404)
        .json({ message: "Application not found or unauthorized" });
    await app.remove();
    res.json({ message: "Application deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
