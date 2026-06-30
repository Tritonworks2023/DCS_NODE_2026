const model = require("../../model/index");

const getTaxFiling = async (id) => {
  const data = await model.taxFilingModel.findOne({ _id: id, is_active: true });
  return data;
};
module.exports = { getTaxFiling };
