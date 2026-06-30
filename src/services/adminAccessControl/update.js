const model = require("../../model/index");
const mongoose = require("mongoose");

const updateAdminAccess = async (id, payload) => {
  const data = await model.adminAccessControlModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { ...payload }
  );

  return data;
};

module.exports = { updateAdminAccess };
