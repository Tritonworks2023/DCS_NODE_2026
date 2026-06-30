
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const fs = require("fs");
const path = require("path");
const moment = require("moment");

const PdfPrinter = require("pdfmake");
// const model = require("../model/index")
const InvoiceModel = require("../model/invoice.model");
const InvoiceTemplateModel = require("../model/invoice_tempelate.model");
const UserManagementModel = require("../model/user_management.model");
const communityManagementModel = require("../model/community_management.model");
const flatManagementModel = require("../model/flat_management.model");


const invoicePdfGenerate = async (payload) => {
  const getInvoiceDetail = await InvoiceModel.findOne({
    invoice_number: payload.invoice_number,
  });

  const getTemplateInfo = await InvoiceTemplateModel.findById(
    getInvoiceDetail.template_id
  );

  const user = await UserManagementModel.findOne({
    _id: new ObjectId(getInvoiceDetail.user_id),
  });

  const community = await communityManagementModel.findOne({
    _id: new ObjectId(getInvoiceDetail.community_id),
  });

  const flatInfo = await flatManagementModel.findOne({
    _id: new ObjectId(user.flat_id),
  });

  const fonts = {
    Roboto: {
      normal: "Helvetica",
      bold: "Helvetica-Bold",
      italics: "Helvetica-Oblique",
      bolditalics: "Helvetica-BoldOblique",
    },
  };

  const printer = new PdfPrinter(fonts);

  // Build table body
  const tableBody = [
    [
      { text: "No.", bold: true, alignment: "center" },
      { text: "Description", bold: true },
      { text: "Quantity", bold: true, alignment: "center" },
      { text: "Amount (RM)", bold: true, alignment: "right" },
    ],
  ];

  getInvoiceDetail.items.forEach((item, index) => {
    tableBody.push([
      { text: `${index + 1}.`, alignment: "center" },
      item.description,
      { text: item.quantity.toString(), alignment: "center" },
      { text: item.price.toFixed(2), alignment: "right" },
    ]);
  });

  // Total row
  tableBody.push([
    { text: "Total Charges (RM)", colSpan: 3, alignment: "right", bold: true },
    {}, {},
    { text: getInvoiceDetail.total_amount.toFixed(2), alignment: "right", bold: true },
  ]);

  // Disclaimer notes
  const disclaimers =
    getTemplateInfo.disclaimer_note?.map((note, i) => `${i + 1}. ${note}`) || [];

  // Document layout
  const docDefinition = {
    content: [
      {
        table: {
          widths: ["*"],
          body: [
            [
              {
                stack: [
                  { text: getInvoiceDetail.template_name, style: "header" },
                  {
                    text: "No 52, Jalan Budiman 22/1, Seksyen 22, 40300 Shah Alam, Selangor, Malaysia\nTel: 03-50312108/03-50312109 Email: vresidensi2mo@gmail.com",
                    style: "subheader",
                  },
                  { text: getInvoiceDetail.template_heading, style: "title" },
                  "\n",
                  {
                    columns: [
                      [
                        { text: user.resident_name, bold: true },
                        `${flatInfo.flat_no}, ${flatInfo.floor_no} floor`,
                        community.communinity_name,
                        community.community_address,
                      ],
                      [
                        { text: `Invoice No: ${getInvoiceDetail.invoice_number}` },
                        `Date: ${moment(getInvoiceDetail.charge_date).format("YYYY-MM-DD")}`,
                        `Payment Due: ${moment(getInvoiceDetail.due_date).format("YYYY-MM-DD")}`,
                        `Account ID: ${getInvoiceDetail.benificiary_account}`,
                      ],
                    ],
                  },
                  "\n",
                  {
                    table: {
                      widths: [30, "*", 60, 80],
                      body: tableBody,
                    },
                    layout: {
                      hLineWidth: () => 0.5,
                      vLineWidth: () => 0.5,
                      paddingLeft: () => 5,
                      paddingRight: () => 5,
                      paddingTop: () => 3,
                      paddingBottom: () => 3,
                    },
                  },
                  "\n",
                  { text: "Disclaimer Notes:", bold: true, margin: [0, 10, 0, 4] },
                  ...disclaimers.map((note) => ({ text: note })),
                ],
              },
            ],
          ],
        },
        layout: {
          hLineWidth: () => 1,
          vLineWidth: () => 1,
          hLineColor: () => "#ccc",
          vLineColor: () => "#ccc",
          paddingLeft: () => 10,
          paddingRight: () => 10,
          paddingTop: () => 10,
          paddingBottom: () => 10,
        },
        margin: [0, 20, 0, 0],
      },
    ],
    styles: {
      header: {
        fontSize: 16,
        bold: true,
        alignment: "center",
        margin: [0, 0, 0, 5],
      },
      subheader: {
        fontSize: 10,
        alignment: "center",
        margin: [0, 0, 0, 10],
      },
      title: {
        fontSize: 14,
        italics: true,
        alignment: "center",
        margin: [0, 0, 0, 10],
      },
    },
    defaultStyle: {
      fontSize: 10,
    },
  };

  const JoinName = community.communinity_name.replace(/\s+/g, "_");

  const filePath = path.join(__dirname, "../../upload", JoinName);
  if (!fs.existsSync(filePath)) fs.mkdirSync(filePath, { recursive: true });

  const fileName = `${getInvoiceDetail.invoice_number}.pdf`;
  const finalPath = path.join(filePath, fileName);

  const pdfDoc = printer.createPdfKitDocument(docDefinition);
  const writeStream = fs.createWriteStream(finalPath);
  pdfDoc.pipe(writeStream);
  pdfDoc.end();

  return new Promise((resolve, reject) => {
    writeStream.on("finish", () => {
      resolve(`upload/${JoinName}/${fileName}`);
    });
    writeStream.on("error", reject);
  });
};


module.exports = { invoicePdfGenerate };
