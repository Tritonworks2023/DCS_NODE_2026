const model = require("../../model/index");

const getEbilling = async (id) => {
  const data = await model.ebillingModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getEbilling };
