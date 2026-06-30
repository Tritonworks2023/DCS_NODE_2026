const model = require("../../model/index");

const createSecurityManagement = async (payload) => {
  const count = await model.securityManagementModel.countDocuments();
  const vendorCode = `VEND-${String(count + 1).padStart(5, "0")}`;
  const data = await model.securityManagementModel.create({
    ...payload,
    vendor_code: vendorCode,
  });
  return data;
};
module.exports = { createSecurityManagement };
