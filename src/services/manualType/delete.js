const model = require("../../model/index");

const deleteManualType = async (id) => {
  const data = await model.manualTypeModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteManualType };
