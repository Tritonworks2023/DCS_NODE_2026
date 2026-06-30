const model = require("../../model/index");

const getMeeting = async (id) => {
  const data = await model.meetingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getMeeting };
