const model = require("../../model/index");

const createNotification = async (payload) => {
  const data = await model.notificationsModel.create({ ...payload });
  return data;
};
module.exports = { createNotification };
