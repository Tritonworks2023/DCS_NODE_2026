const model = require("../../model/index");

const deleteResidentAdv = async (id) => {
  const data = await model.resident_advanceModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteResidentAdv };
