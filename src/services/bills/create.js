const model = require("../../model/index");
const moment = require("moment");

const createBill = async (payload) => {
  const billId = moment().format("YYMMDDhhmmss");
  payload.billId = billId;
  const data = await model.billModel.create({ ...payload });
  return data;
};
module.exports = { createBill };
