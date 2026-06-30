const model = require("../../model/index");
const mongoose = require("mongoose");
const { errorMsg } = require("../../utils");
const moment = require("moment");
const { decryptData } = require("../../utils");

const createPaySlip = async (payload) => {
  try {
    const [month, year] = payload.payroll_month.split("/");
    const startOfMonth = new Date(`${year}-${month}-01`);
    const endOfMonth = new Date(startOfMonth);
    endOfMonth.setMonth(endOfMonth.getMonth() + 1);

    // --- 1️⃣ Fetch attendance of the whole month ---
    const attendanceRecords = await model.masterAttendanceModel
      .find({
        community_id: payload.community_id,
        date: { $gte: startOfMonth, $lt: endOfMonth },
        user_type_name: { $nin: ["OUTSOURCED EMPLOYEE", "SECURITY"] },
      })
      .populate("employee_id")
      .populate("user_type")
      .populate("community_id");

    if (!attendanceRecords.length) {
      throw new Error("No attendance records found for this period.");
    }

    // --- 2️⃣ Group attendance by employee ---
    const employeeMap = {}; // employeeId → summary

    attendanceRecords.forEach((rec) => {
      const emp = rec.employee_id;
      if (!emp) return;

      if (!employeeMap[emp._id]) {
        employeeMap[emp._id] = {
          employee: emp,
          totalHours: 0,
          daysPresent: 0,
        };
      }

      employeeMap[emp._id].totalHours += Number(rec.working_hours || 0);
      employeeMap[emp._id].daysPresent += 1;
    });

    const payslipsToInsert = [];

    // --- 3️⃣ Loop employees (ONE slip per employee) ---
    for (const empId in employeeMap) {
      const { employee, totalHours, daysPresent } = employeeMap[empId];

      // --- Payroll details ---
      const getPayrollDetails = await model.payroll_detailsModel.findOne({
        community_id: payload.community_id,
        user_id: employee._id,
      });

      const decryptedBasicPay = getPayrollDetails.getDecrypted();
      const basicPay = Number(decryptedBasicPay.basic_salary) || 0;
      const dailyPay = basicPay / 26;
      const oneHrRate = dailyPay / 8;

      // --- 3a. Overtime / Late coming calculations ---
      const expectedHours = daysPresent * 8;
      let overtimeAmount = 0;
      let lateComingDeduction = 0;

      if (totalHours > expectedHours) {
        const overtimeHr = totalHours - expectedHours;
        overtimeAmount = overtimeHr * oneHrRate;
      } else if (totalHours < expectedHours) {
        const shortHr = expectedHours - totalHours;
        lateComingDeduction = shortHr * oneHrRate;
      }

      // --- 4️⃣ Fetch leave details ---
      const monthlyLeaves = await model.leaveDetails.find({
        community_id: payload.community_id,
        employee_id: employee._id,
        level1_approval_status: "APPROVED",
        level2_approval_status: { $in: ["APPROVED", null] },
        from_date: { $lt: endOfMonth },
        to_date: { $gte: startOfMonth },
      });

      let annualLeaveDays = 0;
      let sickLeaveDays = 0;
      let unpaidLeaveDays = 0;

      monthlyLeaves.forEach((leave) => {
        const days = Number(leave.no_of_days || 0);
        if (["AL", "EL"].includes(leave.leave_code)) annualLeaveDays += days;
        if (leave.leave_code === "MC") sickLeaveDays += days;
        if (leave.leave_code === "UL") unpaidLeaveDays += days;
      });

      const unpaidLeaveDeduction = unpaidLeaveDays * dailyPay;

      // --- 5️⃣ Permission deductions ---
      const approvedPermissions = await model.permissionModel.find({
        community_id: payload.community_id,
        employee_id: employee._id,
        PERMISSIONDATE: { $gte: startOfMonth, $lt: endOfMonth },
        level1_approval_status: "APPROVED",
        level2_approval_status: { $in: ["APPROVED", null] },
      });

      let totalPermissionHours = 0;
      approvedPermissions.forEach((p) => {
        totalPermissionHours += Number(p.DURATION || 0);
      });

      const freePermissionHours = 2;
      const payablePermissionHours =
        totalPermissionHours > freePermissionHours
          ? totalPermissionHours - freePermissionHours
          : 0;

      const permissionDeduction = payablePermissionHours * oneHrRate;

      // --- 6️⃣ Final calculations ---
      const allowance = 100;

      const totalEarnings = basicPay + overtimeAmount + allowance;
      const totalDeductions =
        lateComingDeduction + unpaidLeaveDeduction + permissionDeduction;

      const netEarnings = totalEarnings - totalDeductions;

      // --- 7️⃣ Prepare payslip (ONE per employee) ---
      payslipsToInsert.push({
        community_id: payload.community_id,
        employee_id: employee._id,
        name: employee.staff_name || "",
        empNo: employee.staff_code || "",
        icNo: employee.emp_ic || "",
        payroll_month: payload.payroll_month,
        pay_type: "Monthly",
        payment_method: "Bank",
        branch: employee.branch || "",
        department: employee.department || "",

        earnings: [
          { description: "Basic", amount: basicPay.toFixed(2) },
          { description: "Overtime", amount: overtimeAmount.toFixed(2) },
          { description: "Allowance", amount: allowance.toFixed(2) },
        ],

        deductions: [
          {
            description: "Late Coming",
            amount: lateComingDeduction.toFixed(2),
          },
          {
            description: "Unpaid Leave",
            amount: unpaidLeaveDeduction.toFixed(2),
          },
          {
            description: "Permission Deduction",
            amount: permissionDeduction.toFixed(2),
          },
        ],

        totals: {
          total_earnings: totalEarnings.toFixed(2),
          total_deductions: totalDeductions.toFixed(2),
          net_earnings: netEarnings.toFixed(2),
        },

        leave_info: {
          annual_leave: annualLeaveDays.toString(),
          sick_leave: sickLeaveDays.toString(),
          unpaid_leave: unpaidLeaveDays.toString(),
          employer_epf: "0.00",
          employer_socso: "0.00",
          ytd_income_tax: "0.00",
          ytd_loan_paid: "0.00",
        },

        generated_by: payload.generated_by,
        status: "Generate",
      });
    }

    // --- 8️⃣ Insert payslips ---
    if (payslipsToInsert.length === 0) {
      throw new Error(
        "No payslips generated — possibly missing employee data."
      );
    }

    return await model.createPayslipModel.insertMany(payslipsToInsert);
  } catch (error) {
    console.error("Error generating payslips:", error);
    throw error;
  }
};

module.exports = { createPaySlip };
