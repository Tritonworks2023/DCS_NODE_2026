const model = require("../../model/index");

const deleteForm = async (id) => {
  const data = await model.changeAddressFormModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteForm };
