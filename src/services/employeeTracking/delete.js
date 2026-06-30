const model = require("../../model/index");

const deleteTracking = async (id) => {
  const data = await model.employeeTrackingModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteTracking };
