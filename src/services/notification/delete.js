const model = require("../../model/index");

const deleteNotification = async (id) => {
  const data = await model.notificationsModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteNotification };
