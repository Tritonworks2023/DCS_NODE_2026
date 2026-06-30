const model = require("../../model/index");

const deleteInvoice = async (id) => {
  const data = await model.invoiceModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteInvoice };
