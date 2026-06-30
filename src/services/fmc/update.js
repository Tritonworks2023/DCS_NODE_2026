const model = require("../../model/index");

const updateFmc = async (id, payload) => {
  const data = await model.facilityManagementCompanyModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateFmc };
