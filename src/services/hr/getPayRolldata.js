const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const getpayRollData = async (id) => {
  const data = await model.payroll_detailsModel.findOne({
    user_id: new mongoose.Types.ObjectId(id),
  });
  return data.getDecrypted();
};

module.exports = { getpayRollData };
