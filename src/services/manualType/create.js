const model = require("../../model/index");

const createManualType = async (payload) => {
  const data = await model.manualTypeModel.create({ ...payload });
  return data;
};
module.exports = { createManualType };
