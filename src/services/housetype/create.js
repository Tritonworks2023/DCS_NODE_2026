const model = require("../../model/index");

const createHouseType = async (payload) => {
  const data = await model.houseTypeModel.create({ ...payload });
  return data;
};
module.exports = { createHouseType };
