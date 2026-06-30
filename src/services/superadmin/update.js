const model = require("../../model/index");

const updateSuperAdmin = async (id, payload) => {
  const data = await model.superAdminModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateSuperAdmin };
