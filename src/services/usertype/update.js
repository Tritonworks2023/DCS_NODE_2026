const model = require("../../model/index");

const updateUsertype = async (id, payload) => {
  const data = await model.userTypeModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateUsertype };
