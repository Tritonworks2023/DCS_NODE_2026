const model = require("../../model/index");

const updateInvoice = async (id, payload) => {
  console.log("payload", payload);
  console.log("id", id);
  const data = await model.invoiceModel.findOneAndUpdate(
    { _id: id },
    { $set: payload },
    { new: true }
  );
  return data;
};
module.exports = { updateInvoice };
