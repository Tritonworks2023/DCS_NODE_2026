const model = require("../../model/index");

const updateChargeSetup = async (id, payload) => {
  const data = await model.chargeSetupModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateChargeSetup };
