const model = require("../../model/index");

const createVisitorType = async (payload) => {
  const data = await model.visitorTypeModel.create({ ...payload });
  return data;
};
module.exports = { createVisitorType };
