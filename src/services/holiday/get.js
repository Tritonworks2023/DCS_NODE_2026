const model = require("../../model/index");

const getHoliday = async (id) => {
  const data = await model.holidayModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getHoliday };
