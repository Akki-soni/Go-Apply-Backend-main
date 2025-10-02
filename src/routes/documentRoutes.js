const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const upload = require("../middleware/upload"); // multer middleware from above
const {
  getDocuments,
  uploadDocument,
  deleteDocument,
} = require("../controllers/documentController");

router.get("/", auth, getDocuments);

// single file upload with field name 'file'
router.post("/", auth, upload.single("file"), uploadDocument);

router.delete("/:id", auth, deleteDocument);

module.exports = router;
