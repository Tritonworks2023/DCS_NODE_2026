const model = require("../../model/index");

const getSuperAdmin = async (id) => {
  const data = await model.superAdminModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getSuperAdmin };
