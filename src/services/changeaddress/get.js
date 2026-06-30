const model = require("../../model/index");

const getForm = async (id) => {
  const data = await model.changeAddressFormModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getForm };
