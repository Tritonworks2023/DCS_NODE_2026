const mongoose = require("mongoose");
const model = require("../../model/index");

const manualPaySlipEntry = async (payload) => {
  const data = await model.createPayslipModel.create({ ...payload });
  return data;
};

module.exports = { manualPaySlipEntry };
