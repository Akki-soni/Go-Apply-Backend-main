const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const {
  getApplications,
  createApplication,
  getApplicationById,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

router.get("/", auth, getApplications);
router.post("/", auth, createApplication);
router.get("/:id", auth, getApplicationById);
router.put("/:id", auth, updateApplication);
router.delete("/:id", auth, deleteApplication);

module.exports = router;
