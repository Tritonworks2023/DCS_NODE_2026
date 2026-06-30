const model = require("../../model/index");
const mongoose = require("mongoose");

const updateAccess = async (id, payload) => {
  const data = await model.accessControlModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { ...payload }
  );

  return data;
};

module.exports = { updateAccess };
