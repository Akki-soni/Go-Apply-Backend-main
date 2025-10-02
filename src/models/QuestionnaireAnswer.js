const mongoose = require("mongoose");

const AnswerSchema = new mongoose.Schema({
  questionId: String, // unique id for question
  answer: mongoose.Schema.Types.Mixed, // answer can be string, number, array etc.
});

const QuestionnaireAnswerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  answers: [AnswerSchema],
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model(
  "QuestionnaireAnswer",
  QuestionnaireAnswerSchema
);
