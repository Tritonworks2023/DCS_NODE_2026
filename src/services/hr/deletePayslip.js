const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const deletePayslip = async (id) => {
  const data = await model.createPayslipModel.findByIdAndDelete({ _id: id });
  return data;
};

module.exports = { deletePayslip };
