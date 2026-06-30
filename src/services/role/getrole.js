const model = require("../../model/index");

const roleById = async (id) => {
  const data = await model.roleModel.findOne({ _id: id, is_active: true });
  return data;
};
module.exports = { roleById };
