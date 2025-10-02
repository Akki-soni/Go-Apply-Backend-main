const express = require("express");
const router = express.Router();
const {
  getFieldsOfStudy,
  getNationalities,
} = require("../controllers/staticController");

router.get("/fields-of-study", getFieldsOfStudy);
router.get("/nationalities", getNationalities);

module.exports = router;
