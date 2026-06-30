const model = require("../../model/index");

const updatevendor = async (id, payload) => {
  const data = await model.vendorManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updatevendor };
