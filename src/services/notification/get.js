const model = require("../../model/index");

const getNotification = async (id) => {
  const data = await model.notificationsModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getNotification };
