const model = require("../../model/index");

const createFmc = async (payload) => {
  const data = await model.facilityManagementCompanyModel.create({
    ...payload,
  });
  return data;
};
module.exports = { createFmc };
