const fieldsOfStudy = require("../data/fieldsOfStudy");
const nationalities = require("../data/nationalities");

exports.getFieldsOfStudy = (req, res) => {
  res.json(fieldsOfStudy);
};

exports.getNationalities = (req, res) => {
  res.json(nationalities);
};
