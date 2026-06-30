const model = require("../../model/index");

const deleteSuperAdmin = async (id) => {
  const data = await model.superAdminModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteSuperAdmin };
