const model = require("../../model/index");

const getFmc = async (id) => {
  const data = await model.facilityManagementCompanyModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getFmc };
