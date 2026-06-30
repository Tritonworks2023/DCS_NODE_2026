const model = require("../../model/index");

const deleteUsertype = async (id) => {
  const data = await model.userTypeModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteUsertype };
