const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const { encryptData } = require("../utils/crypto");
const { decryptData } = require("../utils/crypto");

const payrollDetailsSchema = new mongoose.Schema(
  {
    community_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "community_management",
      required: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    basic_salary: { type: String, required: true },
    bank_name: { type: String, default: "" },
    account_no: { type: String, default: "" },
    epf_employer: { type: String, default: "" },
    epf_employee: { type: String, default: "" },
    social_security_policy_employer: { type: String, default: "" },
    social_security_policy_employee: { type: String, default: "" },
    eis_employer: { type: String, default: "" },
    eis_employee: { type: String, default: "" },
    lhdn: { type: String, default: "" },
    overtime: { type: String, default: "" },
    allowance: { type: String, default: "" },
    advance: { type: String, default: "" },
    unpaid_leave: { type: String, default: "" },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// 🔒 Encrypt fields before saving
payrollDetailsSchema.pre("save", function (next) {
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

  for (const field of fieldsToEncrypt) {
    if (this.isModified(field) && this[field]) {
      this[field] = encryptData(this[field]);
    }
  }

  next();
});

// 🔓 Decrypt fields after fetching
payrollDetailsSchema.methods.getDecrypted = function () {
  const decrypted = {};
  const fieldsToDecrypt = [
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

  for (const field of fieldsToDecrypt) {
    decrypted[field] = this[field] ? decryptData(this[field]) : "";
  }

  decrypted.user_id = this.user_id;
  decrypted.community_id = this.community_id;

  return decrypted;
};

module.exports = mongoose.model("payroll_details", payrollDetailsSchema);
