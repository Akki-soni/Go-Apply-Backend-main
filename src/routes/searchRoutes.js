const express = require("express");
const router = express.Router();
const {
  searchUniversities,
  searchPrograms,
} = require("../controllers/searchController");

router.get("/universities", searchUniversities);
router.get("/programs", searchPrograms);

module.exports = router;
