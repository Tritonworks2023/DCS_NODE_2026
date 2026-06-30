const model = require("../../model/index");

const updateTemplate = async (id, payload) => {
  const data = await model.invoiceTemplateModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateTemplate };
