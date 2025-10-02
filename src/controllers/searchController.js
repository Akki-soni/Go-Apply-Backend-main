const University = require("../models/University");
const Program = require("../models/Program");

exports.searchUniversities = async (req, res) => {
  const { q } = req.query;
  if (!q)
    return res.status(400).json({ message: "Query parameter q required" });

  try {
    const universities = await University.find({
      name: { $regex: q, $options: "i" },
    }).limit(20);
    res.json(universities);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.searchPrograms = async (req, res) => {
  const { q } = req.query;
  if (!q)
    return res.status(400).json({ message: "Query parameter q required" });

  try {
    const programs = await Program.find({
      name: { $regex: q, $options: "i" },
    })
      .limit(20)
      .populate("universityId", "name country logoUrl");
    res.json(programs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
