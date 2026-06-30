const mongoose = require("mongoose");
const model = require("../../model/index");

const createPayroll = async (payload) => {
  const data = await model.payroll_detailsModel.create({ ...payload });
  return data;
};

module.exports = { createPayroll };
