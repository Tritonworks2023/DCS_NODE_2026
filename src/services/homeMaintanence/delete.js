const model = require("../../model/index");

const deleteHomeMaintanence = async (id) => {
  const data = await model.homeMaintanenceModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteHomeMaintanence };
