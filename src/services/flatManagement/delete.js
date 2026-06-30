const model = require("../../model/index");

const deleteFlatManagement = async (id) => {
  const data = await model.flatManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteFlatManagement };
