const mongoose = require("mongoose");
const { Schema } = mongoose;

const payslipSchema = new Schema(
  {
    community_id: { type: Schema.Types.ObjectId, ref: "community_management" },
    employee_id: {
      type: Schema.Types.ObjectId,
      ref: "employee_management",
      required: true,
    },
    empNo: { type: String },
    name: { type: String },
    icNo: { type: String },
    // Payroll period details
    payroll_month: { type: String, required: true }, // e.g. "09/2025"
    pay_type: {
      type: String,
      enum: ["Monthly", "Weekly", "Daily"],
      default: "Monthly",
    },
    payment_method: {
      type: String,
      enum: ["Bank", "Cash", "Cheque"],
      default: "Bank",
    },
    branch: { type: String },
    department: { type: String },

    // EARNINGS section
    earnings: [
      {
        description: { type: String, default: "" },
        rate: { type: String, default: "0" },
        qty: { type: String, default: "0" },
        amount: { type: String, default: "0.0" },
      },
    ],

    // DEDUCTIONS section
    deductions: [
      {
        description: { type: String, default: "" },
        amount: { type: String, default: "0" },
      },
    ],
    // Totals
    totals: {
      total_earnings: { type: String, default: "0" },
      total_deductions: { type: String, default: "0" },
      net_earnings: { type: String, default: "0" },
    },

    // Leave / Statutory Information
    leave_info: {
      annual_leave: { type: String, default: "0" },
      sick_leave: { type: String, default: "0" },
      unpaid_leave: { type: String, default: "0" },
      employer_epf: { type: String, default: "0.00" },
      employer_socso: { type: String, default: "0.00" },
      ytd_income_tax: { type: String, default: "0.00" },
      ytd_loan_paid: { type: String, default: "0.00" },
    },

    // PDF Generation Info
    pdf_url: { type: String }, // store generated file path or S3 URL
    generated_by: { type: Schema.Types.ObjectId, ref: "employee_management" },
    generated_date: { type: Date, default: Date.now },

    status: {
      type: String,
      enum: ["Generated", "Pending", "Paid", "Cancelled", "Generate"],
      default: "Generate",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("payslip", payslipSchema);
