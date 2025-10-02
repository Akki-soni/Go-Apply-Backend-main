const mongoose = require("mongoose");

const UniversitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: String,
  logoUrl: String,
  description: String,
  ranking: Number,
});

module.exports = mongoose.model("University", UniversitySchema);
