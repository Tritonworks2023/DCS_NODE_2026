const model = require("../../model/index");

const updateTax = async (id, payload) => {
  const data = await model.taxSettingsModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateTax };
