const mongoose = require("mongoose");
const { seedRecordToDB } = require("./seeding");

mongoose
  .connect("mongodb://localhost:27017/hivebackup")
  .then(() => {
    console.log("db connected");
    seedRecordToDB();
  })
  .catch((error) => {
    console.log(error);
  });
