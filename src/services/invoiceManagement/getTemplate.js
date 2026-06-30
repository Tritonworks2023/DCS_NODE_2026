const model = require("../../model/index");

const getTemplate = async (id) => {
  const data = await model.invoiceTemplateModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getTemplate };
