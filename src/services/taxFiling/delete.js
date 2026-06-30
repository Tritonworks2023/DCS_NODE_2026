const model = require("../../model/index");

const deletetaxFiling = async (id) => {
  const data = await model.taxFilingModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deletetaxFiling };
