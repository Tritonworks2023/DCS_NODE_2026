// const express = require("express");
// const mongoose = require("mongoose");
// const PdfPrinter = require("pdfmake");
// const fs = require("fs");
// const path = require("path");
// const moment = require("moment");

// const router = express.Router();
// const invoiceModel = require("../../model/invoice.model");
// const billModel = require("../../model/bill.model");
// const billCategoriesModel = require("../../model/billcategories.model");
// const purchaseModel = require("../../model/purchase.model");
// const { communityManagementModel } = require("../../model");

// router.get("/pdf", async (req, res) => {
//   try {
//     const { fromDate, toDate, status, month, financial_year, community_id } =
//       req.query;

//     const dateFilter = {};

//     const community = await communityManagementModel
//       .findOne({ _id: new mongoose.Types.ObjectId(community_id) })
//       .lean();
//     const communityName = community?.communinity_name || "Community Name";
//     const communityAddress =
//       community?.community_address || "Community Address";
//     const communityNumber = community?.contact_number;

//     if (financial_year) {
//       const fyStart = new Date(`${financial_year}-04-01T00:00:00.000Z`);
//       const fyEnd = new Date(
//         `${parseInt(financial_year) + 1}-03-31T23:59:59.999Z`
//       );
//       dateFilter.createdAt = { $gte: fyStart, $lte: fyEnd };
//     } else if (month && fromDate) {
//       const startOfMonth = new Date(fromDate);
//       const endOfMonth = new Date(fromDate);
//       endOfMonth.setMonth(startOfMonth.getMonth() + 1);
//       endOfMonth.setDate(0);
//       endOfMonth.setHours(23, 59, 59, 999);
//       dateFilter.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
//     } else if (fromDate && toDate) {
//       const from = new Date(fromDate);
//       const to = new Date(toDate);
//       dateFilter.createdAt = { $gte: from, $lte: to };
//     }

//     const statusFilter = status ? { status } : {};

//     const invoices = await invoiceModel
//       .find({
//         community_id,
//         ...statusFilter,
//         ...dateFilter,
//       })
//       .lean();

//     const bills = await billModel
//       .find({
//         community_id,
//         ...statusFilter,
//         ...dateFilter,
//       })
//       .lean();

//     const billTypeIds = bills.map((b) => b.bill_type_id);
//     const billTypes = await billCategoriesModel
//       .find({
//         _id: { $in: billTypeIds },
//       })
//       .lean();

//     const getBillType = (id) =>
//       billTypes.find((bc) => String(bc._id) === String(id))?.type || "-";

//     const incomeData = {};
//     const expenseData = {};

//     for (const inv of invoices) {
//       const key = inv.template_name || "-";
//       incomeData[key] = (incomeData[key] || 0) + inv.total_amount;
//     }

//     for (const bill of bills) {
//       const category = getBillType(bill.bill_type_id);
//       const amount = bill.payment_amount || bill.amount || 0;
//       if (bill.type === "INCOME") {
//         incomeData[category] = (incomeData[category] || 0) + amount;
//       } else if (bill.type === "EXPENSE") {
//         expenseData[category] = (expenseData[category] || 0) + amount;
//       }
//     }

//     const purchases = await purchaseModel
//       .find({
//         community_id,
//         ...dateFilter,
//       })
//       .lean();

//     for (const pur of purchases) {
//       const category = pur.requestType || "-";
//       expenseData[category] =
//         (expenseData[category] || 0) + (pur.totalCost || 0);
//     }

//     const formatMap = (obj) =>
//       Object.entries(obj).map(([category, total]) => ({ category, total }));

//     const incomeFormatted = formatMap(incomeData);
//     const expensesFormatted = formatMap(expenseData);

//     const fonts = {
//       Roboto: {
//         normal: "Helvetica",
//         bold: "Helvetica-Bold",
//         italics: "Helvetica-Oblique",
//         bolditalics: "Helvetica-BoldOblique",
//       },
//     };

//     const printer = new PdfPrinter(fonts);

//     const incomeTableBody = [
//       [
//         {
//           text: "S.No",
//           bold: true,
//           fillColor: "#007bff",
//           color: "white",
//           alignment: "center",
//         },
//         { text: "Category", bold: true, fillColor: "#007bff", color: "white" },
//         {
//           text: "Amount (RM)",
//           bold: true,
//           fillColor: "#007bff",
//           color: "white",
//           alignment: "right",
//         },
//       ],
//     ];

//     let totalIncome = 0;

//     incomeFormatted.forEach((item, index) => {
//       totalIncome += item.total;
//       incomeTableBody.push([
//         { text: String(index + 1), alignment: "center" },
//         item.category,
//         { text: item.total.toFixed(2), alignment: "right" },
//       ]);
//     });

//     incomeTableBody.push([
//       { text: "Total Income", colSpan: 2, alignment: "right", bold: true },
//       {},
//       { text: totalIncome.toFixed(2), alignment: "right", bold: true },
//     ]);

//     const expenseTableBody = [
//       [
//         {
//           text: "S.No",
//           bold: true,
//           fillColor: "#007bff",
//           color: "white",
//           alignment: "center",
//         },
//         { text: "Category", bold: true, fillColor: "#007bff", color: "white" },
//         {
//           text: "Amount (RM)",
//           bold: true,
//           fillColor: "#007bff",
//           color: "white",
//           alignment: "right",
//         },
//       ],
//     ];

//     let totalExpenses = 0;

//     expensesFormatted.forEach((item, index) => {
//       totalExpenses += item.total;
//       expenseTableBody.push([
//         { text: String(index + 1), alignment: "center" },
//         item.category,
//         { text: item.total.toFixed(2), alignment: "right" },
//       ]);
//     });

//     expenseTableBody.push([
//       { text: "Total Expenses", colSpan: 2, alignment: "right", bold: true },
//       {},
//       { text: totalExpenses.toFixed(2), alignment: "right", bold: true },
//     ]);

//     const netBalance = totalIncome - totalExpenses;

//     const docDefinition = {
//       content: [
//         { text: communityName, style: "header" },
//         {
//           text: communityAddress,
//           style: "subheader",
//         },
//         {
//           text: communityNumber,
//           style: "subheader",
//           margin: [0, 0, 0, 15],
//         },

//         { text: "Income & Expenditure Statement", style: "title" },
//         {
//           text: `For the period 1 March ${financial_year} to 31 April ${financial_year}`,
//           style: "period",
//           margin: [0, 0, 0, 20],
//         },

//         { text: "Income", style: "sectionHeader" },
//         {
//           table: {
//             headerRows: 1,
//             widths: [40, "*", 100],
//             body: incomeTableBody,
//           },
//           layout: {
//             fillColor: function (rowIndex) {
//               return rowIndex === 0 ? "#007bff" : null;
//             },
//             hLineWidth: function () {
//               return 0.5;
//             },
//             vLineWidth: function () {
//               return 0.5;
//             },
//             hLineColor: function () {
//               return "#aaa";
//             },
//             vLineColor: function () {
//               return "#aaa";
//             },
//             paddingLeft: function () {
//               return 5;
//             },
//             paddingRight: function () {
//               return 5;
//             },
//             paddingTop: function () {
//               return 4;
//             },
//             paddingBottom: function () {
//               return 4;
//             },
//           },
//           margin: [0, 5, 0, 15],
//         },

//         { text: "Expenses", style: "sectionHeader" },
//         {
//           table: {
//             headerRows: 1,
//             widths: [40, "*", 100],
//             body: expenseTableBody,
//           },
//           layout: {
//             fillColor: function (rowIndex) {
//               return rowIndex === 0 ? "#007bff" : null;
//             },
//             hLineWidth: function () {
//               return 0.5;
//             },
//             vLineWidth: function () {
//               return 0.5;
//             },
//             hLineColor: function () {
//               return "#aaa";
//             },
//             vLineColor: function () {
//               return "#aaa";
//             },
//             paddingLeft: function () {
//               return 5;
//             },
//             paddingRight: function () {
//               return 5;
//             },
//             paddingTop: function () {
//               return 4;
//             },
//             paddingBottom: function () {
//               return 4;
//             },
//           },
//           margin: [0, 5, 0, 15],
//         },

//         {
//           text: `Net Balance: RM ${netBalance.toFixed(2)}`,
//           alignment: "right",
//           bold: true,
//           fontSize: 11,
//           margin: [0, 10, 0, 0],
//         },
//       ],
//       styles: {
//         header: { fontSize: 16, bold: true, alignment: "center" },
//         subheader: { fontSize: 9, alignment: "center" },
//         title: { fontSize: 13, bold: true, alignment: "center" },
//         period: { fontSize: 10, alignment: "center" },
//         sectionHeader: { fontSize: 11, bold: true, margin: [0, 10, 0, 5] },
//       },
//       defaultStyle: { fontSize: 9 },
//     };

//     const fileName = `Expenses_${financial_year}.pdf`;
//     const dirPath = path.join(__dirname, "../../../upload/expenses");
//     if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

//     const filePath = path.join(dirPath, fileName);
//     const pdfDoc = printer.createPdfKitDocument(docDefinition);
//     const writeStream = fs.createWriteStream(filePath);

//     pdfDoc.pipe(writeStream);
//     pdfDoc.end();

//     writeStream.on("finish", () => {
//       return res.status(200).json({
//         Status: "Success",
//         Code: 200,
//         Message: "Expense PDF generated",
//         PdfLink: `https://hiveconnect.my/api/upload/expenses/${fileName}`,
//       });
//     });

//     writeStream.on("error", (err) => {
//       console.error(err);
//       res
//         .status(500)
//         .json({ Status: "Failed", Message: "Error generating PDF" });
//     });
//   } catch (error) {
//     console.error(error);
//     res
//       .status(500)
//       .json({ Status: "Failed", Message: "Internal server error" });
//   }
// });

// ////////////////////////////////////////////////

// const generatePdf = async (req, res, type) => {
//   try {
//     const { fromDate, toDate, status, month, financial_year, community_id } = req.query;

//     const dateFilter = {};
//     const community = await communityManagementModel
//       .findOne({ _id: new mongoose.Types.ObjectId(community_id) })
//       .lean();

//     const communityName = community?.communinity_name || "Community Name";
//     const communityAddress = community?.community_address || "Community Address";
//     const communityNumber = community?.contact_number || "Contact Number";

//     if (financial_year) {
//       const fyStart = new Date(`${financial_year}-04-01T00:00:00.000Z`);
//       const fyEnd = new Date(`${parseInt(financial_year) + 1}-03-31T23:59:59.999Z`);
//       dateFilter.createdAt = { $gte: fyStart, $lte: fyEnd };
//     } else if (month && fromDate) {
//       const startOfMonth = new Date(fromDate);
//       const endOfMonth = new Date(fromDate);
//       endOfMonth.setMonth(startOfMonth.getMonth() + 1);
//       endOfMonth.setDate(0);
//       endOfMonth.setHours(23, 59, 59, 999);
//       dateFilter.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
//     } else if (fromDate && toDate) {
//       const from = new Date(fromDate);
//       const to = new Date(toDate);
//       dateFilter.createdAt = { $gte: from, $lte: to };
//     }

//     const statusFilter = status ? { status } : {};

//     const invoices = await invoiceModel.find({ community_id, ...statusFilter, ...dateFilter }).lean();
//     const bills = await billModel.find({ community_id, ...statusFilter, ...dateFilter }).lean();

//     const billTypeIds = bills.map(b => b.bill_type_id);
//     const billTypes = await billCategoriesModel.find({ _id: { $in: billTypeIds } }).lean();

//     const getBillType = id => billTypes.find(bc => String(bc._id) === String(id))?.type || "-";

//     const incomeData = {};
//     const expenseData = {};

//     invoices.forEach(inv => {
//       const key = inv.template_name || "-";
//       incomeData[key] = (incomeData[key] || 0) + inv.total_amount;
//     });

//     bills.forEach(bill => {
//       const category = getBillType(bill.bill_type_id);
//       const amount = bill.payment_amount || bill.amount || 0;
//       if (bill.type === "INCOME") {
//         incomeData[category] = (incomeData[category] || 0) + amount;
//       } else if (bill.type === "EXPENSE") {
//         expenseData[category] = (expenseData[category] || 0) + amount;
//       }
//     });

//     const purchases = await purchaseModel.find({ community_id, ...dateFilter }).lean();

//     purchases.forEach(pur => {
//       const category = pur.requestType || "-";
//       expenseData[category] = (expenseData[category] || 0) + (pur.totalCost || 0);
//     });

//     const dataMap = type === 'income' ? incomeData : expenseData;

//     const formatMap = obj => Object.entries(obj).map(([category, total]) => ({ category, total }));
//     const formattedData = formatMap(dataMap);

//     const fonts = {
//       Roboto: {
//         normal: "Helvetica",
//         bold: "Helvetica-Bold",
//         italics: "Helvetica-Oblique",
//         bolditalics: "Helvetica-BoldOblique",
//       },
//     };

//     const printer = new PdfPrinter(fonts);

//     const tableBody = [
//       [
//         { text: "S.No", bold: true, fillColor: "#007bff", color: "white", alignment: "center" },
//         { text: "Category", bold: true, fillColor: "#007bff", color: "white" },
//         { text: "Amount (RM)", bold: true, fillColor: "#007bff", color: "white", alignment: "right" },
//       ],
//     ];

//     let total = 0;

//     formattedData.forEach((item, index) => {
//       total += item.total;
//       tableBody.push([
//         { text: String(index + 1), alignment: "center" },
//         item.category,
//         { text: item.total.toFixed(2), alignment: "right" },
//       ]);
//     });

//     tableBody.push([
//       { text: type === 'income' ? "Total Income" : "Total Expenses", colSpan: 2, alignment: "right", bold: true },
//       {},
//       { text: total.toFixed(2), alignment: "right", bold: true },
//     ]);

//     const docDefinition = {
//       content: [
//         { text: communityName, style: "header" },
//         { text: communityAddress, style: "subheader" },
//         { text: communityNumber, style: "subheader", margin: [0, 0, 0, 15] },
//         { text: type === 'income' ? "Income Statement" : "Expenditure Statement", style: "title" },
//         { text: `For the period 1 April ${financial_year} to 31 March ${financial_year}`, style: "period", margin: [0, 0, 0, 20] },
//         {
//           table: {
//             headerRows: 1,
//             widths: [40, "*", 100],
//             body: tableBody,
//           },
//           layout: {
//             fillColor: rowIndex => rowIndex === 0 ? "#007bff" : null,
//             hLineWidth: () => 0.5,
//             vLineWidth: () => 0.5,
//             hLineColor: () => "#aaa",
//             vLineColor: () => "#aaa",
//             paddingLeft: () => 5,
//             paddingRight: () => 5,
//             paddingTop: () => 4,
//             paddingBottom: () => 4,
//           },
//         },
//       ],
//       styles: {
//         header: { fontSize: 16, bold: true, alignment: "center" },
//         subheader: { fontSize: 9, alignment: "center" },
//         title: { fontSize: 13, bold: true, alignment: "center" },
//         period: { fontSize: 10, alignment: "center" },
//       },
//       defaultStyle: { fontSize: 9 },
//     };

//     const fileName = `${type}_${financial_year}.pdf`;
//     const dirPath = path.join(__dirname, "../../../upload/expenses");
//     if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

//     const filePath = path.join(dirPath, fileName);
//     const pdfDoc = printer.createPdfKitDocument(docDefinition);
//     const writeStream = fs.createWriteStream(filePath);

//     pdfDoc.pipe(writeStream);
//     pdfDoc.end();

//     writeStream.on("finish", () => {
//       res.status(200).json({
//         Status: "Success",
//         Code: 200,
//         Message: `${type} PDF generated`,
//         PdfLink: `https://hiveconnect.my/api/upload/expenses/${fileName}`,
//       });
//     });

//     writeStream.on("error", err => {
//       console.error(err);
//       res.status(500).json({ Status: "Failed", Message: "Error generating PDF" });
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ Status: "Failed", Message: "Internal server error" });
//   }
// };

// router.get("/pdf/income", (req, res) => generatePdf(req, res, 'income'));
// router.get("/pdf/expense", (req, res) => generatePdf(req, res, 'expense'));
// module.exports = router;

const express = require("express");
const mongoose = require("mongoose");
const PdfPrinter = require("pdfmake");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const invoiceModel = require("../../model/invoice.model");
const billModel = require("../../model/bill.model");
const billCategoriesModel = require("../../model/billcategories.model");
const purchaseModel = require("../../model/purchase.model");
const communityManagementModel = require("../../model/community_management.model");

async function generatePdf(req, res, type) {
  console.log("type", type);
  try {
    const { fromDate, toDate, status, month, financial_year, community_id } =
      req.query;

    const getTitleByType = (type) => {
      const lowerType = type.toLowerCase();
      if (lowerType === "income") return "Income Statement";
      if (lowerType === "expense") return "Expenditure Statement";
      return "Income & Expenditure Statement"; // default for 'both' or anything else
    };

    const dateFilter = {};

    const community = await communityManagementModel
      .findOne({ _id: new mongoose.Types.ObjectId(community_id) })
      .lean();
    const communityName = community?.communinity_name || "Community Name";
    const communityAddress =
      community?.community_address || "Community Address";
    const communityNumber = community?.contact_number || "";

    if (financial_year) {
      const fyStart = new Date(`${financial_year}-04-01T00:00:00.000Z`);
      const fyEnd = new Date(
        `${parseInt(financial_year) + 1}-03-31T23:59:59.999Z`
      );
      dateFilter.createdAt = { $gte: fyStart, $lte: fyEnd };
    } else if (month && fromDate) {
      const startOfMonth = new Date(fromDate);
      const endOfMonth = new Date(fromDate);
      endOfMonth.setMonth(startOfMonth.getMonth() + 1);
      endOfMonth.setDate(0);
      endOfMonth.setHours(23, 59, 59, 999);
      dateFilter.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
    } else if (fromDate && toDate) {
      const from = new Date(fromDate);
      const to = new Date(toDate);
      dateFilter.createdAt = { $gte: from, $lte: to };
    }

    const statusFilter = status ? { status } : {};

    const invoices = await invoiceModel
      .find({ community_id, ...statusFilter, ...dateFilter })
      .lean();
    const bills = await billModel
      .find({ community_id, ...statusFilter, ...dateFilter })
      .lean();
    const billTypeIds = bills.map((b) => b.bill_type_id);
    const billTypes = await billCategoriesModel
      .find({ _id: { $in: billTypeIds } })
      .lean();

    const getBillType = (id) =>
      billTypes.find((bc) => String(bc._id) === String(id))?.type || "-";

    const incomeData = {};
    const expenseData = {};

    for (const inv of invoices) {
      const key = inv.template_name || "-";
      incomeData[key] = (incomeData[key] || 0) + inv.total_amount;
    }

    for (const bill of bills) {
      const category = getBillType(bill.bill_type_id);
      const amount = bill.payment_amount || bill.amount || 0;
      if (bill.type === "INCOME") {
        incomeData[category] = (incomeData[category] || 0) + amount;
      } else if (bill.type === "EXPENSE") {
        expenseData[category] = (expenseData[category] || 0) + amount;
      }
    }

    const purchases = await purchaseModel
      .find({ community_id, ...dateFilter })
      .lean();

    for (const pur of purchases) {
      const category = pur.requestType || "-";
      expenseData[category] =
        (expenseData[category] || 0) + (pur.totalCost || 0);
    }

    const formatMap = (obj) =>
      Object.entries(obj).map(([category, total]) => ({ category, total }));

    const incomeFormatted = formatMap(incomeData);
    const expensesFormatted = formatMap(expenseData);

    const fonts = {
      Roboto: {
        normal: "Helvetica",
        bold: "Helvetica-Bold",
        italics: "Helvetica-Oblique",
        bolditalics: "Helvetica-BoldOblique",
      },
    };

    const printer = new PdfPrinter(fonts);

    const incomeTableBody = [
      [
        {
          text: "S.No",
          bold: true,
          fillColor: "#007bff",
          color: "white",
          alignment: "center",
        },
        { text: "Category", bold: true, fillColor: "#007bff", color: "white" },
        {
          text: "Amount (RM)",
          bold: true,
          fillColor: "#007bff",
          color: "white",
          alignment: "right",
        },
      ],
    ];

    let totalIncome = 0;

    incomeFormatted.forEach((item, index) => {
      totalIncome += item.total;
      incomeTableBody.push([
        { text: String(index + 1), alignment: "center" },
        item.category,
        { text: item.total.toFixed(2), alignment: "right" },
      ]);
    });

    incomeTableBody.push([
      { text: "Total Income", colSpan: 2, alignment: "right", bold: true },
      {},
      { text: totalIncome.toFixed(2), alignment: "right", bold: true },
    ]);

    const expenseTableBody = [
      [
        {
          text: "S.No",
          bold: true,
          fillColor: "#007bff",
          color: "white",
          alignment: "center",
        },
        { text: "Category", bold: true, fillColor: "#007bff", color: "white" },
        {
          text: "Amount (RM)",
          bold: true,
          fillColor: "#007bff",
          color: "white",
          alignment: "right",
        },
      ],
    ];

    let totalExpenses = 0;
    const utilityExpenses = ["Electricity", "Water", "Sewer", "Gas"];
    const taxExpenses = ["Tax"];
    const utilityTable = [];
    const taxTable = [];
    let utilityTotal = 0;
    let taxTotal = 0;

    expensesFormatted.forEach((item) => {
      if (utilityExpenses.includes(item.category)) {
        utilityTable.push([
          { text: String(utilityTable.length + 1), alignment: "center" },
          item.category,
          { text: item.total.toFixed(2), alignment: "right" },
        ]);
        utilityTotal += item.total;
      } else if (taxExpenses.includes(item.category)) {
        taxTable.push([
          { text: String(taxTable.length + 1), alignment: "center" },
          item.category,
          { text: item.total.toFixed(2), alignment: "right" },
        ]);
        taxTotal += item.total;
      } else {
        totalExpenses += item.total;
        expenseTableBody.push([
          { text: String(expenseTableBody.length), alignment: "center" },
          item.category,
          { text: item.total.toFixed(2), alignment: "right" },
        ]);
      }
    });

    expenseTableBody.push([
      { text: "Total Expenses", colSpan: 2, alignment: "right", bold: true },
      {},
      { text: totalExpenses.toFixed(2), alignment: "right", bold: true },
    ]);

    utilityTable.push([
      { text: "Total Utilities", colSpan: 2, alignment: "right", bold: true },
      {},
      { text: utilityTotal.toFixed(2), alignment: "right", bold: true },
    ]);

    if (taxTable.length) {
      taxTable.push([
        { text: "Total SST", colSpan: 2, alignment: "right", bold: true },
        {},
        { text: taxTotal.toFixed(2), alignment: "right", bold: true },
      ]);
    }

    const totalOutflow = totalExpenses + utilityTotal + taxTotal;
    const surplusBeforeTax =
      totalIncome - (totalExpenses + utilityTotal + taxTotal);
    const surplusAfterTax = surplusBeforeTax - taxTotal;

    const surplusRows = [
      {
        table: {
          widths: ["*", "auto"],
          body: [
            [
              {
                text: "Profit / Loss before SST",
                alignment: "right",
                bold: true,
                fontSize: 11,
                border: [false, false, false, false],
              },
              {
                text: `RM   ${surplusBeforeTax.toFixed(2)}`,
                alignment: "right",
                bold: true,
                fontSize: 11,
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: "SST Amount:",
                alignment: "right",
                bold: true,
                fontSize: 11,
                border: [false, false, false, false],
              },
              {
                text: `RM   ${taxTotal.toFixed(2)}`,
                alignment: "right",
                bold: true,
                fontSize: 11,
                border: [false, false, false, false],
              },
            ],
            [
              {
                text: "Profit / Loss after SST:",
                alignment: "right",
                bold: true,
                fontSize: 11,
                border: [false, false, false, false],
              },
              {
                text: `RM   ${surplusAfterTax.toFixed(2)}`,
                alignment: "right",
                bold: true,
                fontSize: 11,
                border: [false, false, false, false],
              },
            ],
          ],
        },
        layout: "noBorders",
        margin: [0, 10, 0, 0],
      },
    ];

    const content = [
      { text: communityName, style: "header" },
      { text: communityAddress, style: "subheader" },
      { text: communityNumber, style: "subheader", margin: [0, 0, 0, 15] },
      { text: getTitleByType(type), style: "title" },

      {
        text: `For the period 1 April ${financial_year} to 31 March ${financial_year}`,
        style: "period",
        margin: [0, 0, 0, 20],
      },
    ];

    const utilityTableFormatted = {
      table: {
        headerRows: 1,
        widths: [40, "*", 100],
        body: [
          [
            {
              text: "S.No",
              bold: true,
              fillColor: "#007bff",
              color: "white",
              alignment: "center",
            },
            {
              text: "Category",
              bold: true,
              fillColor: "#007bff",
              color: "white",
            },
            {
              text: "Amount (RM)",
              bold: true,
              fillColor: "#007bff",
              color: "white",
              alignment: "right",
            },
          ],
          ...utilityTable,
          //   [
          //     { text: 'Total Utilities', colSpan: 2, alignment: 'right', bold: true }, {},
          //     { text: utilityTotal.toFixed(2), alignment: 'right', bold: true }
          //   ]
        ],
      },
      layout: "lightHorizontalLines",
      margin: [0, 5, 0, 15],
    };

    const taxTableFormatted = {
      table: {
        headerRows: 1,
        widths: [40, "*", 100],
        body: [
          [
            {
              text: "S.No",
              bold: true,
              fillColor: "#007bff",
              color: "white",
              alignment: "center",
            },
            {
              text: "Category",
              bold: true,
              fillColor: "#007bff",
              color: "white",
            },
            {
              text: "Amount (RM)",
              bold: true,
              fillColor: "#007bff",
              color: "white",
              alignment: "right",
            },
          ],
          ...taxTable,
          //   [
          //     { text: 'Total Tax', colSpan: 2, alignment: 'right', bold: true }, {},
          //     { text: taxTotal.toFixed(2), alignment: 'right', bold: true }
          //   ]
        ],
      },
      layout: "lightHorizontalLines",
      margin: [0, 5, 0, 15],
    };

    if (type.toLowerCase() === "income") {
      content.push({ text: "Income", style: "sectionHeader" });
      content.push({
        table: { headerRows: 1, widths: [40, "*", 100], body: incomeTableBody },
        layout: "lightHorizontalLines",
        margin: [0, 5, 0, 15],
      });
    }

    if (type.toLowerCase() === "expense") {
      content.push({ text: "Expenses", style: "sectionHeader" });
      content.push({
        table: {
          headerRows: 1,
          widths: [40, "*", 100],
          body: expenseTableBody,
        },
        layout: "lightHorizontalLines",
        margin: [0, 5, 0, 15],
      });

      content.push({ text: "Utilities", style: "sectionHeader" });
      content.push(utilityTableFormatted);

      if (taxTable.length > 1) {
        content.push({ text: "SST", style: "sectionHeader" });
        content.push(taxTableFormatted);
      }

      // content.push(...surplusRows);
    }

    if (type.toLowerCase() === "both") {
      content.push({ text: "Income", style: "sectionHeader" });
      content.push({
        table: { headerRows: 1, widths: [40, "*", 100], body: incomeTableBody },
        layout: "lightHorizontalLines",
        margin: [0, 5, 0, 15],
      });

      content.push({ text: "Expenses", style: "sectionHeader" });
      content.push({
        table: {
          headerRows: 1,
          widths: [40, "*", 100],
          body: expenseTableBody,
        },
        layout: "lightHorizontalLines",
        margin: [0, 5, 0, 15],
      });

      content.push({ text: "Utilities", style: "sectionHeader" });
      content.push(utilityTableFormatted);

      if (taxTable.length > 1) {
        content.push({ text: "SST", style: "sectionHeader" });
        content.push(taxTableFormatted);
      }

      content.push(...surplusRows);
    }

    const docDefinition = {
      content,
      styles: {
        header: { fontSize: 16, bold: true, alignment: "center" },
        subheader: { fontSize: 9, alignment: "center" },
        title: { fontSize: 13, bold: true, alignment: "center" },
        period: { fontSize: 10, alignment: "center" },
        sectionHeader: { fontSize: 11, bold: true, margin: [0, 10, 0, 5] },
      },
      defaultStyle: { fontSize: 9 },
    };

    const fileName = `Report_${type}_${financial_year}.pdf`;
    const dirPath = path.join(__dirname, "../../../upload/expenses");
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

    const filePath = path.join(dirPath, fileName);
    const pdfDoc = printer.createPdfKitDocument(docDefinition);
    const writeStream = fs.createWriteStream(filePath);

    pdfDoc.pipe(writeStream);
    pdfDoc.end();

    writeStream.on("finish", () => {
      res.status(200).json({
        Status: "Success",
        Code: 200,
        Message: `${type} PDF generated`,
        PdfLink: `https://hiveconnect.my/api/upload/expenses/${fileName}`,
      });
    });

    writeStream.on("error", (err) => {
      console.error(err);
      res
        .status(500)
        .json({ Status: "Failed", Message: "Error generating PDF" });
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ Status: "Failed", Message: "Internal server error" });
  }
}

router.get("/pdf/income", (req, res) => generatePdf(req, res, "Income"));
router.get("/pdf/expense", (req, res) => generatePdf(req, res, "Expense"));
router.get("/pdf/both", (req, res) => generatePdf(req, res, "Both"));

router.get("/profitloss", async (req, res) => {
  try {
    const { fromDate, toDate, status, month, financial_year, community_id } =
      req.query;

    const dateFilter = {};

    if (financial_year) {
      const fyStart = new Date(`${financial_year}-04-01T00:00:00.000Z`);
      const fyEnd = new Date(
        `${parseInt(financial_year) + 1}-03-31T23:59:59.999Z`
      );
      dateFilter.createdAt = { $gte: fyStart, $lte: fyEnd };
    } else if (month) {
      // Expected month format: "MM-YYYY" (e.g., "06-2025")
      const [monthPart, yearPart] = month.split("-");

      const startOfMonth = new Date(`${yearPart}-${monthPart}-01T00:00:00Z`);
      const endOfMonth = new Date(startOfMonth);
      endOfMonth.setMonth(startOfMonth.getMonth() + 1);
      endOfMonth.setDate(0);
      endOfMonth.setHours(23, 59, 59, 999);

      if (!isNaN(startOfMonth.getTime())) {
        dateFilter.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
      }
    } else if (fromDate && toDate) {
      const from = new Date(fromDate);
      const to = new Date(toDate);
      dateFilter.createdAt = { $gte: from, $lte: to };
    }

    const statusFilter = status ? { status } : {};

    const invoices = await invoiceModel
      .find({ community_id, ...statusFilter, ...dateFilter })
      .lean();
    const bills = await billModel
      .find({ community_id, ...statusFilter, ...dateFilter })
      .lean();
    const billTypeIds = bills.map((b) => b.bill_type_id);
    const billTypes = await billCategoriesModel
      .find({ _id: { $in: billTypeIds } })
      .lean();

    const getBillType = (id) =>
      billTypes.find((bc) => String(bc._id) === String(id))?.type || "-";

    const incomeData = {};
    const expenseData = {};
    const utilityExpenses = ["Electricity", "Water", "Sewer", "Gas"];
    const taxExpenses = ["Tax"];

    for (const inv of invoices) {
      const key = inv.template_name || "-";
      incomeData[key] = (incomeData[key] || 0) + inv.total_amount;
    }

    for (const bill of bills) {
      const category = getBillType(bill.bill_type_id);
      const amount = bill.payment_amount || bill.amount || 0;
      if (bill.type === "INCOME") {
        incomeData[category] = (incomeData[category] || 0) + amount;
      } else if (bill.type === "EXPENSE") {
        expenseData[category] = (expenseData[category] || 0) + amount;
      }
    }

    const purchases = await purchaseModel
      .find({ community_id, ...dateFilter })
      .lean();
    for (const pur of purchases) {
      const category = pur.requestType || "-";
      expenseData[category] =
        (expenseData[category] || 0) + (pur.totalCost || 0);
    }

    const incomeObj = {};
    const expenseObj = {};
    const utilityObj = {};
    const taxObj = {};

    let totalIncome = 0;
    let totalExpenses = 0;
    let totalUtilities = 0;
    let totalTax = 0;

    Object.entries(incomeData).forEach(([category, total]) => {
      const value = parseFloat(total.toFixed(2));
      incomeObj[category] = value;
      totalIncome += value;
    });

    Object.entries(expenseData).forEach(([category, total]) => {
      const value = parseFloat(total.toFixed(2));
      if (utilityExpenses.includes(category)) {
        utilityObj[category] = value;
        totalUtilities += value;
      } else if (taxExpenses.includes(category)) {
        taxObj[category] = value;
        totalTax += value;
      } else {
        expenseObj[category] = value;
        totalExpenses += value;
      }
    });

    const totalOutflow = totalExpenses + totalUtilities + totalTax;
    const profitBeforeTax = totalIncome - totalOutflow;
    const profitAfterTax = profitBeforeTax - totalTax;

    return res.status(200).json({
      Status: "Success",
      Code: 200,
      Message: "Income & Expense data fetched successfully",
      Data: {
        Income: {
          categories: incomeObj,
          total: parseFloat(totalIncome.toFixed(2)),
        },
        Expense: {
          categories: expenseObj,
          total: parseFloat(totalExpenses.toFixed(2)),
        },
        Utilities: {
          categories: utilityObj,
          total: parseFloat(totalUtilities.toFixed(2)),
        },
        Tax: {
          categories: taxObj,
          total: parseFloat(totalTax.toFixed(2)),
        },
        Summary: {
          profit_before_tax: parseFloat(profitBeforeTax.toFixed(2)),
          tax_amount: parseFloat(totalTax.toFixed(2)),
          profit_after_tax: parseFloat(profitAfterTax.toFixed(2)),
        },
      },
    });
  } catch (error) {
    console.log("error", error);
    console.error(error);
    return res
      .status(500)
      .json({ Status: "Failed", Message: "Internal Server Error" });
  }
});

module.exports = router;
