const model = require("../../model/index");

const getChargeSetup = async (id) => {
  const data = await model.chargeSetupModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getChargeSetup };
