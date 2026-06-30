const model = require("../../model/index");

const deleteTerminology = async (id) => {
  const data = await model.terminologyModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteTerminology };
