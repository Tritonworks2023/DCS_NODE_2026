const model = require("../../model/index");

const updateLeaveBal = async (id, payload) => {
  const data = await model.leaveBalanceModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateLeaveBal };
