const model = require("../../model/index");

const deleteRole = async (id) => {
  const data = await model.roleModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteRole };
