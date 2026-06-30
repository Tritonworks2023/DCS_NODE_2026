const model = require("../../model/index");

const updateTracking = async (id, payload) => {
  const data = await model.employeeTrackingModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateTracking };
