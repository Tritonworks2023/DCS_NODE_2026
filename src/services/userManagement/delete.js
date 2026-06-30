const model = require("../../model/index");

const deleteUser = async (id) => {
  const data = await model.userMangemnetModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteUser };
