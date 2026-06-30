const model = require("../../model/index");

const deleteChargeSetup = async (id) => {
  const data = await model.chargeSetupModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteChargeSetup };
