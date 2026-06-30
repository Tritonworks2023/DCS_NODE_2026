const model = require("../../model/index");

const deletePet = async (id) => {
  const data = await model.petManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deletePet };
