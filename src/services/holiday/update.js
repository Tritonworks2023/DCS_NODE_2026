const model = require("../../model/index");

const updateHoliday = async (id, payload) => {
  const data = await model.holidayModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateHoliday };
