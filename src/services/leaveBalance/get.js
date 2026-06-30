const model = require("../../model/index");

const getLeaveBal = async (id) => {
  const data = await model.leaveBalanceModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getLeaveBal };
