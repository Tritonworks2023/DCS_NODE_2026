const model = require("../../model/index");

const deleteLeaveBal = async (id) => {
  const data = await model.leaveBalanceModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteLeaveBal };
