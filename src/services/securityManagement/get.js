const model = require("../../model/index");


const getSecurityManagement = async (id) => {
  const data = await model.securityManagementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};

module.exports = { getSecurityManagement};
