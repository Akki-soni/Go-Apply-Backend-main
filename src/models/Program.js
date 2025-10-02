const mongoose = require("mongoose");

const ProgramSchema = new mongoose.Schema({
  universityId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "University",
    required: true,
  },
  name: { type: String, required: true },
  degreeType: String, // e.g., 'Bachelors', 'Masters', 'PhD'
  duration: String, // e.g., '2 years'
  requirements: String,
});

module.exports = mongoose.model("Program", ProgramSchema);
