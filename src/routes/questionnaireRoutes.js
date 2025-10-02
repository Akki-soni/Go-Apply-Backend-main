const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const {
  getQuestionnaire,
  saveAnswers,
} = require("../controllers/questionnaireController");

router.get("/questionnaire", auth, getQuestionnaire);
router.post("/questionnaire", auth, saveAnswers);

module.exports = router;
