const model = require("../../model/index");
const mongoose = require("mongoose");
const { errorMsg } = require("../../utils");
const moment = require("moment");

const createLeaveBal = async (payload) => {
  const data = await model.leaveBalanceModel.create({ ...payload });

  return data;
};
module.exports = { createLeaveBal };
