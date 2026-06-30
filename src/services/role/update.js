const model = require("../../model/index");

const updateRole = async (id, payload) => {
  const data = await model.roleModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateRole };
