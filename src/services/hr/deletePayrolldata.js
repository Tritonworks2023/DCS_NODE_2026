const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const deletePayRollData = async (id) => {
  const data = await model.payroll_detailsModel.findOneAndDelete({
    user_id: new mongoose.Types.ObjectId(id),
  });
  return data;
};

module.exports = { deletePayRollData };
