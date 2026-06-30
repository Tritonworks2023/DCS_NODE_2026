const model = require("../../model/index");

const updateSubmittedForm = async (id, payload) => {
  const data = await model.changeAddressFormModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateSubmittedForm };
