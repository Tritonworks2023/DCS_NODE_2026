const model = require("../../model/index");

const deleteExpence = async (id) => {
  const data = await model.expenceManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteExpence };
