const model = require("../../model/index");

const createChargeSetup = async (payload) => {
  const data = await model.chargeSetupModel.create({ ...payload });
  return data;
};
module.exports = { createChargeSetup };
