const model = require("../../model/index");

const updateTaxFiling = async (id, payload) => {
  const data = await model.taxFilingModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateTaxFiling };
