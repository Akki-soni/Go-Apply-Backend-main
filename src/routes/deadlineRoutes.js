const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getDeadlines,
  createDeadline,
} = require("../controllers/deadlineController");

router.get("/", auth, getDeadlines);
router.post("/", auth, createDeadline);

module.exports = router;
