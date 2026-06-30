const model = require("../../model/index");

const createHomeMaintanence = async (payload) => {
  const data = await model.homeMaintanenceModel.create({ ...payload });
  return data;
};
module.exports = { createHomeMaintanence };
