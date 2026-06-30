const model = require("../../model/index");

const deleteTax = async (id) => {
  const data = await model.taxSettingsModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteTax };
