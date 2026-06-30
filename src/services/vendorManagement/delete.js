const model = require("../../model/index");

const deleteVendor = async (id) => {
  const data = await model.vendorManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteVendor };
