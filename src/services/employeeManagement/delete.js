const model = require("../../model/index");

const deleteEmployee = async (id) => {
  const data = await model.employeeManagementModel.findOneAndUpdate(
    { _id: id }, //community_id:community_id need to add
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteEmployee };
