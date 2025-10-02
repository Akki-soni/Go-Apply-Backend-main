const Document = require("../models/Document");

exports.getDocuments = async (req, res) => {
  try {
    const docs = await Document.find({ userId: req.user.id });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.uploadDocument = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { applicationId, type } = req.body;
    const url = req.file.path;

    const newDoc = new Document({
      userId: req.user.id,
      applicationId: applicationId || null,
      type,
      url,
    });

    await newDoc.save();
    res.status(201).json(newDoc);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Document not found" });
    if (doc.userId.toString() !== req.user.id)
      return res.status(403).json({ message: "Unauthorized" });

    await doc.remove();
    // Optionally delete file from disk using fs.unlink

    res.json({ message: "Document deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
