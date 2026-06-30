const model = require("../../model/index");

const createEnquiry = async (payload) => {
  const data = await model.newEnquiryModel.create({ ...payload });
  return data;
};
module.exports = { createEnquiry };
