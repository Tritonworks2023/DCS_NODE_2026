const model = require("../../model/index");

const updateExpence = async (id, payload) => {
  const data = await model.expenceManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateExpence };
