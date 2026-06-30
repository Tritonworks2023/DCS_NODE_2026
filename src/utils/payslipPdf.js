const PdfPrinter = require("pdfmake");
const fs = require("fs");
const payslipModel = require("../model/payslip.model");
const communityModel = require("../model/community_management.model");
const path = require("path");
const mongoose = require("mongoose");

const generatePayslip = async (payload) => {
  try {
    const fonts = {
      Roboto: {
        normal: "Helvetica",
        bold: "Helvetica-Bold",
        italics: "Helvetica-Oblique",
        bolditalics: "Helvetica-BoldOblique",
      },
    };

    const printer = new PdfPrinter(fonts);

    const payslipData = await payslipModel
      .findOne({
        _id: new mongoose.Types.ObjectId(payload._id),
        status: "Generate",
      })
      .populate("employee_id")
      .populate("community_id");

    // 🔹 Helper to build earnings/deductions table
    function buildEarningsTable(earnings, deductions, totals) {
      const rows = [
        [
          { text: "EARNINGS", bold: true },
          { text: "RATE", bold: true },
          { text: "QTY", bold: true },
          { text: "AMOUNT", bold: true },
          { text: "DEDUCTIONS", bold: true },
          { text: "AMOUNT", bold: true },
        ],
      ];

      // add earnings/deductions rows
      const maxLength = Math.max(earnings.length, deductions.length);
      for (let i = 0; i < maxLength; i++) {
        const e = earnings[i] || {};
        const d = deductions[i] || {};
        rows.push([
          e.description || "",
          e.rate ? Number(e.rate).toFixed(2) : "",
          e.qty ? Number(e.qty).toFixed(2) : "0.00",
          e.amount ? Number(e.amount).toFixed(2) : "",
          d.description || "",
          d.amount ? Number(d.amount).toFixed(2) : "",
        ]);
      }

      // add an empty row for spacing
      rows.push([
        { text: "", colSpan: 6, border: [false, false, false, false] },
        {},
        {},
        {},
        {},
        {},
      ]);

      // Totals row
      rows.push([
        { text: "TOTAL EARNINGS", colSpan: 3, alignment: "right", bold: true },
        {},
        {},
        {
          text: Number(totals.total_earnings)?.toFixed(2) || "0.00",
          bold: true,
        },
        { text: "TOTAL DEDUCTIONS", alignment: "right", bold: true },
        {
          text: Number(totals.total_deductions)?.toFixed(2) || "0.00",
          bold: true,
        },
      ]);

      // Net earnings row
      rows.push([
        {
          text: "NET EARNINGS",
          colSpan: 5,
          alignment: "right",
          bold: true,
          fillColor: "#f0f0f0",
        },
        {},
        {},
        {},
        {},
        {
          text: Number(totals.net_earnings)?.toFixed(2) || "0.00",
          bold: true,
          fillColor: "#f0f0f0",
        },
      ]);

      return rows;
    }

    // 🔹 PDF definition
    const docDefinition = {
      pageSize: "A4",
      pageMargins: [40, 30, 40, 40],
      content: [
        { text: payslipData.community_id.communinity_name, style: "header" },
        {
          style: "detailsTable",
          table: {
            widths: ["15%", "30%", "15%", "40%"],
            body: [
              [
                "Emp. No.",
                payslipData.employee_id.staff_code,
                "Branch",
                payslipData.branch,
              ],
              [
                "Name",
                payslipData.employee_id.staff_name,
                "Dept.",
                payslipData.department,
              ],
              [
                "I/C No.",
                payslipData.employee_id.emp_ic,
                "P/Method",
                payslipData.payment_method,
              ],
              ["", "", "P/Type", payslipData.pay_type],
            ],
          },
          layout: "noBorders",
        },

        {
          text: `Payroll for Full Month of ${payslipData.payroll_month}`,
          style: "sectionHeader",
          margin: [0, 10, 0, 5],
        },

        {
          style: "mainTable",
          table: {
            widths: ["25%", "15%", "10%", "15%", "25%", "10%"],
            body: buildEarningsTable(
              payslipData.earnings,
              payslipData.deductions,
              payslipData.totals
            ),
          },
          layout: {
            hLineWidth: function (i) {
              return i === 0 || i === 1 ? 1 : 0.5;
            },
            vLineWidth: function () {
              return 0.5;
            },
          },
        },

        {
          style: "subTable",
          table: {
            widths: ["25%", "10%", "25%", "10%", "25%", "10%"],
            body: [
              [
                "ANNUAL LEAVE (PTD Taken)",
                payslipData.leave_info.annual_leave,
                "SICK LEAVE (PTD)",
                payslipData.leave_info.sick_leave,
                "UNPAID LEAVE",
                payslipData.leave_info.unpaid_leave,
              ],
              [
                "EMPLOYER EPF",
                payslipData.leave_info.employer_epf,
                "EMPLOYER SOCSO",
                payslipData.leave_info.employer_socso,
                "YTD INCOME TAX",
                payslipData.leave_info.ytd_income_tax,
              ],
              [
                "YTD LOAN PAID",
                payslipData.leave_info.ytd_loan_paid,
                "",
                "",
                "",
                "",
              ],
            ],
          },
          layout: "noBorders",
          margin: [0, 10, 0, 0],
        },

        {
          columns: [
            { text: "Certified Correct: ___________________", width: "50%" },
            {
              text: "Received By: ___________________",
              width: "50%",
              alignment: "right",
            },
          ],
          margin: [0, 20, 0, 0],
        },
      ],

      styles: {
        header: { fontSize: 13, bold: true, margin: [0, 0, 0, 10] },
        sectionHeader: { fontSize: 11, bold: true },
        detailsTable: { fontSize: 9, margin: [0, 0, 0, 10] },
        mainTable: { fontSize: 9 },
        subTable: { fontSize: 7 },
      },
    };

    // 🔹 Generate PDF
    const pdfDoc = printer.createPdfKitDocument(docDefinition);
    const dirPath = path.join(__dirname, "../upload/payslip");
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

    // Generate file name
    const fileName = `${payslipData.payroll_month.split("/").join("")}_${
      payslipData.empNo
    }.pdf`;
    const filePath = path.join(dirPath, fileName);

    // Check if file already exists
    if (fs.existsSync(filePath)) {
      console.log(`⚠️ File already exists: ${fileName}`);
      // Option 1: Skip creating new file
      return;

      // Option 2 (alternative): Create a unique file
      // const timestamp = Date.now();
      // const newFilePath = path.join(dirPath, `${payslipData.payroll_month}_${payslipData.empNo}_${timestamp}.pdf`);
      // pdfDoc.pipe(fs.createWriteStream(newFilePath));
    } else {
      pdfDoc.pipe(fs.createWriteStream(filePath));
      pdfDoc.end();
      console.log(`✅ Payslip created: ${fileName}`);
      // once PDF creation is complete, update DB
      const filePathUrl = filePath.split("src");
      const urlPath = `https://hiveconnect.my/api${filePathUrl[1]}`;
      pdfDoc.on("end", async () => {
        try {
          await payslipModel.findByIdAndUpdate(
            payslipData._id,
            { $set: { pdf_url: urlPath, status: "Generated" } },
            { new: true }
          );
          console.log(`✅ PDF path saved in DB: ${urlPath}`);
        } catch (err) {
          console.error("❌ Error updating payslip path:", err);
        }
      });
    }
  } catch (error) {
    console.log(error);
  }
};

module.exports = { generatePayslip };
