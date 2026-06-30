const model = require("../../model/index");

const getTax = async (id) => {
  const data = await model.taxSettingsModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getTax };
