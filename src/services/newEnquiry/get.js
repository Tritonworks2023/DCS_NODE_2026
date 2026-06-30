const model = require("../../model/index");

const getEnquiry = async (id) => {
  const data = await model.newEnquiryModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getEnquiry };
