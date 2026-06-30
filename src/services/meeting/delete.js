const model = require("../../model/index");

const deleteMeeting = async (id) => {
  const data = await model.meetingModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteMeeting };
