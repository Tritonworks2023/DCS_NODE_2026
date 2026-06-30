const model = require("../../model/index");

const updateFlatManagement = async (id, payload) => {
  const data = await model.flatManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateFlatManagement };
