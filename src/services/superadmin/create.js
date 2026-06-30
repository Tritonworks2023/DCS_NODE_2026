const model = require("../../model/index");

const createSuperAdmin = async (payload) => {
  const data = await model.superAdminModel.create({ ...payload });
  return data;
};
module.exports = { createSuperAdmin };
