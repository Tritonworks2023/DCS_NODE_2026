const model = require("../../model/index");
const mongoose = require("mongoose");

const deleteimportantContact = async (id) => {
  console.log("id", id);
  const data = await model.importantcontact.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteimportantContact };
