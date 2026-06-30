const model = require("../../model/index");

const deleteFmc = async (id) => {
  const data = await model.facilityManagementCompanyModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteFmc };
