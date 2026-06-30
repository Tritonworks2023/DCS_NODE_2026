const model = require("../../model/index");

const updateEbilling = async (id, payload) => {
  const data = await model.ebillingModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateEbilling };
