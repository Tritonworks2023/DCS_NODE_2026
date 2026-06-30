const model = require("../../model/index");

const createTracking = async (payload) => {
  const data = await model.employeeTrackingModel.create({ ...payload });
  return data;
};
module.exports = { createTracking };
