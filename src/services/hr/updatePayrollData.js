const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg, encryptData } = require("../../utils");

function encryptUpdatePayload(payload) {
  const fieldsToEncrypt = [
    "basic_salary",
    "account_no",
    "bank_name",
    "epf_employer",
    "epf_employee",
    "social_security_policy_employer",
    "social_security_policy_employee",
    "eis_employer",
    "eis_employee",
  ];

  fieldsToEncrypt.forEach((field) => {
    if (payload[field]) {
      payload[field] = encryptData(payload[field]);
    }
  });

  return payload;
}

const updatePayrollData = async (id, payload) => {
  const encryptedPayload = encryptUpdatePayload({ ...payload });

  const data = await model.payroll_detailsModel.findOneAndUpdate(
    { user_id: new mongoose.Types.ObjectId(id) },
    encryptedPayload,
    { new: true, runValidators: true }
  );

  return data;
};

module.exports = { updatePayrollData };
