const model = require("../../model/index");

const deleteAdminAccess = async (id) => {
  const data = await model.adminAccessControlModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteAdminAccess };
