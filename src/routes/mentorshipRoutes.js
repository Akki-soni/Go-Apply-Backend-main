const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getMentors,
  requestMentorship,
} = require("../controllers/mentorshipController");

router.get("/", auth, getMentors);
router.post("/request", auth, requestMentorship);

module.exports = router;
