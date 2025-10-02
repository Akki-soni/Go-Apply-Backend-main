const mongoose = require("mongoose");
const db = async () => {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("MongoDB Connected");
    })
    .catch((err) => {
      console.log(err, "MongoDB not Connected");
    });
};
module.exports = db;
