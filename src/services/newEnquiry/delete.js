const model = require("../../model/index");

const deleteEnquiry = async (id) => {
  const data = await model.newEnquiryModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteEnquiry };
