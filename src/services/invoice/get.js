const model = require("../../model/index");

const getInvoice= async (id) => {
  const data = await model.invoiceModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getInvoice};
