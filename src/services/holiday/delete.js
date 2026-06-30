const model = require("../../model/index");
const mongoose = require("mongoose");

const deleteHoliday = async (id) => {
  const data = await model.holidayModel.findOne(
    { _id: id },
    // { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteHoliday };
