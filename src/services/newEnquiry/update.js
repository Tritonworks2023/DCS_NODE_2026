const model = require("../../model/index");

const updateEnquiry = async (id, payload) => {
  const data = await model.newEnquiryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateEnquiry };
