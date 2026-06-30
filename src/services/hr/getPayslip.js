const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const getPaySlip = async (id) => {
  const data = await model.createPayslipModel.findOne({
    _id: new mongoose.Types.ObjectId(id),
  });
  return data;
};

module.exports = { getPaySlip };
