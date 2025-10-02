const QuestionnaireAnswer = require("../models/QuestionnaireAnswer");
const questionnaireSteps = require("../data/questionnaire");

exports.getQuestionnaire = (req, res) => {
  // Returns static questionnaire steps/options
  res.json(questionnaireSteps);
};

exports.saveAnswers = async (req, res) => {
  try {
    const userId = req.user.id;
    const { answers } = req.body; // expects array of { questionId, answer }

    let existing = await QuestionnaireAnswer.findOne({ userId });
    if (existing) {
      existing.answers = answers;
      existing.updatedAt = new Date();
      await existing.save();
    } else {
      existing = new QuestionnaireAnswer({ userId, answers });
      await existing.save();
    }

    res.json({ message: "Answers saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
