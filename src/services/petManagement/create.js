const model = require("../../model/index");

const createPet = async (payload) => {
  const data = await model.petManagementModel.create({ ...payload });
  return data;
};
module.exports = { createPet };
