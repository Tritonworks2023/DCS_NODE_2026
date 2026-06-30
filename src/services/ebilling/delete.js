const model = require("../../model/index");

const deleteEbilling = async (id) => {
  const data = await model.ebillingModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteEbilling };
