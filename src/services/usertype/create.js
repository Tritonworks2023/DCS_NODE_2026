const model = require("../../model/index");

const createUsertype = async (payload) => {

  if (payload.user_type) {
      payload.user_type = payload.user_type.toUpperCase();
  }
  const data = await model.userTypeModel.create({ ...payload });
  return data;
};
module.exports = { createUsertype };
