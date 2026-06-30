const model = require("../../model/index");

const getTracking = async (id) => {
  const data = await model.employeeTrackingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getTracking };
