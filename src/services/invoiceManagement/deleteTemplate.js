const model = require("../../model/index");

const deleteTemplate = async (id) => {
  const data = await model.invoiceTemplateModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteTemplate };
