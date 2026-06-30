const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const createEbilling = async (payload) => {
  const exist = await model.ebillingModel.findOne({ card: payload.card });
  if (exist) {
    throw new Error(errorMsg.DATA_ALREADY_EXISTS);
  }
  const data = await model.ebillingModel.create({ ...payload });
  return data;
};
module.exports = { createEbilling };
