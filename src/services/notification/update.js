const model = require("../../model/index");

const updateNotification = async (id, payload) => {
  const data = await model.notificationsModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateNotification };
