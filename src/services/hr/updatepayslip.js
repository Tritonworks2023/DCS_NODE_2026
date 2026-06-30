const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const updatePayslip = async (id, payload) => {
  const data = await model.createPayslipModel.findOneAndUpdate(
    { _id: new mongoose.Types.ObjectId(id) },
    { ...payload }
  );
  return data;
};

module.exports = { updatePayslip };
