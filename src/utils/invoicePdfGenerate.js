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

// const invoicePdfGenerate = async (payload) => {
//   const browser = await puppeteer.launch({
//     headless: true,
//      executablePath: "/usr/bin/chromium-browser",
//   });
//   const page = await browser.newPage();

//   const getInvoiceDetail = await InvoiceModel.findOne({

//     invoice_number: payload.invoice_number,
//   });
//   console.log('getInvoiceDetail', getInvoiceDetail)

//   const getTemplateInfo = await InvoiceTemplateModel.findById(
//     getInvoiceDetail.template_id
//   );

//   const user = await UserManagementModel.findOne({
//     _id: new ObjectId(getInvoiceDetail.user_id),
//   });

//   const community = await communityManagementModel.findOne({
//     _id: new ObjectId(getInvoiceDetail.community_id),
//   });

//   const flatInfo = await flatManagementModel.findOne({
//     _id: new ObjectId(user.flat_id),
//   });

//   let additionalRowHTML = "";
//   let additionalNotesHTML = "";

//   if (Array.isArray(getInvoiceDetail.items)) {
//     getInvoiceDetail.items.forEach((record, index) => {
//       additionalRowHTML += `
//                   <tr>
//                       <td>${index + 1}.</td>
//                       <td >${record.description}</td>
//                       <td >${record.quantity}</td>
//                       <td >${record.price}</td>
//                   </tr>
//             `;
//     });
//   } else {
//     console.error("Data is not an array");
//     return;
//   }

//   if (Array.isArray(getTemplateInfo.disclaimer_note)) {
//     getTemplateInfo.disclaimer_note.forEach((record, index) => {
//       additionalNotesHTML += `
//                   <p>${index + 1}. ${record}</p>
//             `;
//     });
//   } else {
//     console.error("Data is not an array");
//     return;
//   }

//   const table = `<!DOCTYPE html>
//  <html lang="en">
//  <head>
//      <meta charset="UTF-8">
//      <meta name="viewport" content="width=device-width, initial-scale=1.0">
//      <title>Invoice</title>
//      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
//      <style>
//          body {
//              font-family: Arial, sans-serif;
//              margin: 20px;
//              background-color: #F9F9F9;
//          }
//          .invoice-container {
//              max-width: 800px;
//              margin: auto;
//              background: white;
//              border: 1px solid #ccc;
//              padding: 20px;
//              border-radius: 5px;
//              box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
//          }
//          .header h2 {
//              text-align: center;
//              margin-bottom: 30px;
//              font-size: 12px;
//          }
//          .header h1 {
//              font-size: 18px;
//              text-align: center;
//              margin-bottom 5px;
//          }
//          .details, .charges, .footer {
//              margin-bottom: 20px;
//          }
//          .details p {
//              margin-bottom: 0px;
//              font-size: 12px;
//          }
//          .text-secondary {
//              color: gray;
//          }
//          .table {
//              margin-top: 20px;
//          }
//          .footer {
//              font-size: 12px;
//              color: #555;
//          }
//          .footer p {
//              margin: 0;
//          }
//          th,td {
//              font-size: small;
//          }
//          .main-header {
//              text-transform: uppercase;
//              letter-spacing: 8px;
//              font-size: 30px;
//              text-align: center;
//          }
//      </style>
//  </head>
//  <body>
//  <div class="invoice-container">
//      <div class="header">
//          <h1>${getInvoiceDetail.template_name}</h1>
//          <h2>No 52, Jalan Budiman 22/1, Seksyen 22, 40300 Shah Alam, Selangor, Malaysia
//              Tel: 03-50312108/03-50312109 Email: vresidensi2mo@gmail.com</h2>
//      </div>
//      <hr>
//      <div>
//          <h1 class="main-header mb-3 text-secondary">${
//            getInvoiceDetail.template_heading
//          }</h1>
//      </div>
//          <div class="row">
//              <div class="col-6 p-2 d-flex justify-content-center border">
//                  <div class="details">
//                  <p><strong>${user.resident_name}</strong></p>
//                  <p>${flatInfo.flat_no},${flatInfo.floor_no} floor </p>
//                  <p>${community.communinity_name}</p>
//                  <p>${community.community_address}</p>
//              </div>
//              </div>
//              <div class="col-6 p-2 d-flex justify-content-center">
//                  <div class="details">
//                  <p><strong>Invoice No:</strong> ${
//                    getInvoiceDetail.invoice_number
//                  }</p>
//                  <p><strong>Date:</strong> ${moment(
//                    getInvoiceDetail.charge_date
//                  ).format("YYYY-MM-DD")}</p>
//                  <p><strong>Payment Due:</strong> ${moment(
//                    getInvoiceDetail.due_date
//                  ).format("YYYY-MM-DD")}</p>
//                  <p><strong>Account ID:</strong> ${
//                    getInvoiceDetail.benificiary_account
//                  }</p>
//              </div>
//              </div>
//          </div>
//      <div class="charges">
//          <table class="table table-bordered">
//              <thead>
//                  <tr>
//                      <th>No.</th>
//                      <th>Description</th>
//                      <th>Quantity</th>
//                      <th>Amount (RM)</th>
//                  </tr>
//              </thead>
//              <tbody>
//             ${additionalRowHTML}
//              </tbody>
//              <tfoot>
//                  <tr>
//                      <th colspan="2">Total Charges (RM)</th>
//                      <th> ${""} </th>
//                      <th>${getInvoiceDetail.total_amount}</th>
//                  </tr>
//              </tfoot>
//          </table>
//      </div>
//      <div class="footer">
//          ${additionalNotesHTML}
//      </div>
//  </div>
//  </body>
//  </html>`;

//   console.log("========table============", table, "===========");

//   await page.setContent(table);
//   console.log("========page============", page, "======pageee  =====");
//   const pdf = await page.pdf();
//   const filePath = path.join(__dirname, "../../upload");
//   const existFolder = fs.existsSync(
//     `${filePath}/${community.communinity_name}`
//   );
//   if (!existFolder) {
//     fs.mkdirSync(`${filePath}/${community.communinity_name}`, {
//       recursive: true,
//     });
//   }
//   const uploadedpath = `${filePath}/${community.communinity_name}/${getInvoiceDetail.invoice_number}.pdf`;
//   fs.writeFile(`${uploadedpath}`, pdf, (err) => {
//     if (err) {
//       console.log(err);
//     } else {
//       console.log("upload success");
//     }
//   });
//   return `upload/${uploadedpath.split("upload")[1]}`;
// };
// const invoicePdfGenerate = async (payload) => {
//   const getInvoiceDetail = await InvoiceModel.findOne({
//     invoice_number: payload.invoice_number,
//   });

//   const getTemplateInfo = await InvoiceTemplateModel.findById(
//     getInvoiceDetail.template_id
//   );

//   const user = await UserManagementModel.findOne({
//     _id: new ObjectId(getInvoiceDetail.user_id),
//   });

//   const community = await communityManagementModel.findOne({
//     _id: new ObjectId(getInvoiceDetail.community_id),
//   });

//   const flatInfo = await flatManagementModel.findOne({
//     _id: new ObjectId(user.flat_id),
//   });

//   const fonts = {
//     Roboto: {
//       normal: "Helvetica",
//       bold: "Helvetica-Bold",
//       italics: "Helvetica-Oblique",
//       bolditalics: "Helvetica-BoldOblique",
//     },
//   };

//   const printer = new PdfPrinter(fonts);

//   // Build table body
//   const tableBody = [
//     [
//       { text: "No.", bold: true, alignment: "center" },
//       { text: "Description", bold: true },
//       { text: "Quantity", bold: true, alignment: "center" },
//       { text: "Amount (RM)", bold: true, alignment: "right" },
//     ],
//   ];

//   getInvoiceDetail.items.forEach((item, index) => {
//     tableBody.push([
//       { text: `${index + 1}.`, alignment: "center" },
//       item.description,
//       { text: item.quantity.toString(), alignment: "center" },
//       { text: item.price.toFixed(2), alignment: "right" },
//     ]);
//   });

//   // Total row
//   tableBody.push([
//     { text: "Total Charges (RM)", colSpan: 3, alignment: "right", bold: true },
//     {},
//     {},
//     {
//       text: getInvoiceDetail.total_amount.toFixed(2),
//       alignment: "right",
//       bold: true,
//     },
//   ]);

//   // Disclaimer notes
//   const disclaimers =
//     getTemplateInfo.disclaimer_note?.map((note, i) => `${i + 1}. ${note}`) ||
//     [];

//   // Document layout
//   const docDefinition = {
//     content: [
//       {
//         table: {
//           widths: ["*"],
//           body: [
//             [
//               {
//                 stack: [
//                   { text: getInvoiceDetail.template_name, style: "header" },
//                   {
//                     text: "No 52, Jalan Budiman 22/1, Seksyen 22, 40300 Shah Alam, Selangor, Malaysia\nTel: 03-50312108/03-50312109 Email: vresidensi2mo@gmail.com",
//                     style: "subheader",
//                   },
//                   { text: getInvoiceDetail.template_heading, style: "title" },
//                   "\n",
//                   {
//                     columns: [
//                       [
//                         { text: user.resident_name, bold: true },
//                         `${flatInfo.flat_no}, ${flatInfo.floor_no} floor`,
//                         community.communinity_name,
//                         community.community_address,
//                       ],
//                       [
//                         {
//                           text: `Invoice No: ${getInvoiceDetail.invoice_number}`,
//                         },
//                         `Date: ${
//                           getInvoiceDetail.charge_date
//                             ? moment(getInvoiceDetail.charge_date).format(
//                                 "YYYY-MM-DD"
//                               )
//                             : `${getInvoiceDetail.charge_days}th of the month`
//                         }`,
//                         `Payment Due: ${
//                           getInvoiceDetail.due_date
//                             ? moment(getInvoiceDetail.due_date).format(
//                                 "YYYY-MM-DD"
//                               )
//                             : `${getInvoiceDetail.due_days}th of the month`
//                         }`,

//                         `Account ID: ${getInvoiceDetail.benificiary_account}`,
//                       ],
//                     ],
//                   },
//                   "\n",
//                   {
//                     table: {
//                       widths: [30, "*", 60, 80],
//                       body: tableBody,
//                     },
//                     layout: {
//                       hLineWidth: () => 0.5,
//                       vLineWidth: () => 0.5,
//                       paddingLeft: () => 5,
//                       paddingRight: () => 5,
//                       paddingTop: () => 3,
//                       paddingBottom: () => 3,
//                     },
//                   },
//                   "\n",
//                   {
//                     text: "Disclaimer Notes:",
//                     bold: true,
//                     margin: [0, 10, 0, 4],
//                   },
//                   ...disclaimers.map((note) => ({ text: note })),
//                 ],
//               },
//             ],
//           ],
//         },
//         layout: {
//           hLineWidth: () => 1,
//           vLineWidth: () => 1,
//           hLineColor: () => "#ccc",
//           vLineColor: () => "#ccc",
//           paddingLeft: () => 10,
//           paddingRight: () => 10,
//           paddingTop: () => 10,
//           paddingBottom: () => 10,
//         },
//         margin: [0, 20, 0, 0],
//       },
//     ],
//     styles: {
//       header: {
//         fontSize: 16,
//         bold: true,
//         alignment: "center",
//         margin: [0, 0, 0, 5],
//       },
//       subheader: {
//         fontSize: 10,
//         alignment: "center",
//         margin: [0, 0, 0, 10],
//       },
//       title: {
//         fontSize: 14,
//         italics: true,
//         alignment: "center",
//         margin: [0, 0, 0, 10],
//       },
//     },
//     defaultStyle: {
//       fontSize: 10,
//     },
//   };

//   const JoinName = community.communinity_name.replace(/\s+/g, "_");

//   const filePath = path.join(__dirname, "../../upload", JoinName);
//   if (!fs.existsSync(filePath)) fs.mkdirSync(filePath, { recursive: true });

//   const fileName = `${getInvoiceDetail.invoice_number}.pdf`;
//   const finalPath = path.join(filePath, fileName);

//   const pdfDoc = printer.createPdfKitDocument(docDefinition);
//   const writeStream = fs.createWriteStream(finalPath);
//   pdfDoc.pipe(writeStream);
//   pdfDoc.end();

//   return new Promise((resolve, reject) => {
//     writeStream.on("finish", () => {
//       resolve(`upload/${JoinName}/${fileName}`);
//     });
//     writeStream.on("error", reject);
//   });
// };

const axios = require("axios");

// const invoicePdfGenerate = async (payload) => {
//   const getInvoiceDetail = await InvoiceModel.findOne({
//     invoice_number: payload.invoice_number,
//   });

//   const getTemplateInfo = await InvoiceTemplateModel.findById(
//     getInvoiceDetail.template_id
//   );

//   const user = await UserManagementModel.findOne({
//     _id: new ObjectId(getInvoiceDetail.user_id),
//   });

//   const community = await communityManagementModel.findOne({
//     _id: new ObjectId(getInvoiceDetail.community_id),
//   });

//   const flatInfo = await flatManagementModel.findOne({
//     _id: new ObjectId(user.flat_id),
//   });

//   const fonts = {
//     Roboto: {
//       normal: "Helvetica",
//       bold: "Helvetica-Bold",
//       italics: "Helvetica-Oblique",
//       bolditalics: "Helvetica-BoldOblique",
//     },
//   };

//   const printer = new PdfPrinter(fonts);

//   // Build table body
//   const tableBody = [
//     [
//       { text: "No.", bold: true, alignment: "center" },
//       { text: "Description", bold: true },
//       { text: "Quantity", bold: true, alignment: "center" },
//       { text: "Amount (RM)", bold: true, alignment: "right" },
//     ],
//   ];

//   getInvoiceDetail.items.forEach((item, index) => {
//     tableBody.push([
//       { text: `${index + 1}.`, alignment: "center" },
//       item.description,
//       { text: item.quantity.toString(), alignment: "center" },
//       { text: item.price.toFixed(2), alignment: "right" },
//     ]);
//   });

//   // Total row
//   tableBody.push([
//     { text: "Total Charges (RM)", colSpan: 3, alignment: "right", bold: true },
//     {},
//     {},
//     {
//       text: getInvoiceDetail.total_amount.toFixed(2),
//       alignment: "right",
//       bold: true,
//     },
//   ]);

//   // Disclaimer notes
//   const disclaimers =
//     getTemplateInfo.disclaimer_note?.map((note, i) => `${i + 1}. ${note}`) ||
//     [];

//   // Document layout
//   const docDefinition = {
//     content: [
//       {
//         table: {
//           widths: ["*"],
//           body: [
//             [
//               {
//                 stack: [
//                   { text: getInvoiceDetail.template_name, style: "header" },
//                   {
//                     text: "No 52, Jalan Budiman 22/1, Seksyen 22, 40300 Shah Alam, Selangor, Malaysia\nTel: 03-50312108/03-50312109 Email: vresidensi2mo@gmail.com",
//                     style: "subheader",
//                   },
//                   { text: getInvoiceDetail.template_heading, style: "title" },
//                   "\n",
//                   {
//                     columns: [
//                       [
//                         { text: user.resident_name, bold: true },
//                         `${flatInfo.flat_no}, ${flatInfo.floor_no} floor`,
//                         community.communinity_name,
//                         community.community_address,
//                       ],
//                       [
//                         {
//                           text: `Invoice No: ${getInvoiceDetail.invoice_number}`,
//                         },
//                         `Date: ${
//                           getInvoiceDetail.charge_date
//                             ? moment(getInvoiceDetail.charge_date).format(
//                                 "YYYY-MM-DD"
//                               )
//                             : `${getInvoiceDetail.charge_days}th of the month`
//                         }`,
//                         `Payment Due: ${
//                           getInvoiceDetail.due_date
//                             ? moment(getInvoiceDetail.due_date).format(
//                                 "YYYY-MM-DD"
//                               )
//                             : `${getInvoiceDetail.due_days}th of the month`
//                         }`,
//                         `Account ID: ${getInvoiceDetail.benificiary_account}`,
//                       ],
//                     ],
//                   },
//                   "\n",
//                   {
//                     table: {
//                       widths: [30, "*", 60, 80],
//                       body: tableBody,
//                     },
//                     layout: {
//                       hLineWidth: () => 0.5,
//                       vLineWidth: () => 0.5,
//                       paddingLeft: () => 5,
//                       paddingRight: () => 5,
//                       paddingTop: () => 3,
//                       paddingBottom: () => 3,
//                     },
//                   },
//                   "\n",
//                   {
//                     text: "Payment Info",
//                     style: "title",
//                     margin: [0, 20, 0, 10],
//                   },
//                   {
//                     columns: [
//                       {
//                         width: "50%",
//                         stack: [
//                           { text: "Payment Description:", bold: true },
//                           getInvoiceDetail.payment_description || "N/A",
//                           "\n",
//                           { text: "Payment Approved:", bold: true },
//                           getInvoiceDetail.is_payment_approved
//                             ? "✅ Approved"
//                             : "❌ Not Approved",
//                         ],
//                       },
//                     {
//   width: "50%",
//   stack: [
//     { text: "Proof of Payment:", bold: true },
//     ...(Array.isArray(getInvoiceDetail.payment_proof)
//       ? getInvoiceDetail.payment_proof.map((url) => {
//           const finalUrl = `https://hiveconnect.my/api${url.startsWith("/") ? "" : "/"}${url}`;
//           if (finalUrl.endsWith(".pdf")) {
//             return {
//               text: "PDF Link",
//               link: finalUrl,
//               color: "blue",
//               decoration: "underline",
//               margin: [0, 5, 0, 5],
//             };
//           } else {
//             return {
//               image: finalUrl,
//               width: 100,
//               margin: [0, 5, 0, 5],
//             };
//           }
//         })
//       : [{ text: "No proof available" }]),
//   ],
// },

//                     ],
//                   },
//                   "\n",
//                   {
//                     text: "Disclaimer Notes:",
//                     bold: true,
//                     margin: [0, 10, 0, 4],
//                   },
//                   ...disclaimers.map((note) => ({ text: note })),
//                 ],
//               },
//             ],
//           ],
//         },
//         layout: {
//           hLineWidth: () => 1,
//           vLineWidth: () => 1,
//           hLineColor: () => "#ccc",
//           vLineColor: () => "#ccc",
//           paddingLeft: () => 10,
//           paddingRight: () => 10,
//           paddingTop: () => 10,
//           paddingBottom: () => 10,
//         },
//         margin: [0, 20, 0, 0],
//       },
//     ],
//     styles: {
//       header: {
//         fontSize: 16,
//         bold: true,
//         alignment: "center",
//         margin: [0, 0, 0, 5],
//       },
//       subheader: {
//         fontSize: 10,
//         alignment: "center",
//         margin: [0, 0, 0, 10],
//       },
//       title: {
//         fontSize: 14,
//         italics: true,
//         alignment: "center",
//         margin: [0, 0, 0, 10],
//       },
//     },
//     defaultStyle: {
//       fontSize: 10,
//     },
//   };

//   const JoinName = community.communinity_name.replace(/\s+/g, "_");

//   const filePath = path.join(__dirname, "../../upload", JoinName);
//   if (!fs.existsSync(filePath)) fs.mkdirSync(filePath, { recursive: true });

//   const fileName = `${getInvoiceDetail.invoice_number}.pdf`;
//   const finalPath = path.join(filePath, fileName);

//   const pdfDoc = printer.createPdfKitDocument(docDefinition);
//   const writeStream = fs.createWriteStream(finalPath);
//   pdfDoc.pipe(writeStream);
//   pdfDoc.end();

//   return new Promise((resolve, reject) => {
//     writeStream.on("finish", () => {
//       resolve(`upload/${JoinName}/${fileName}`);
//     });
//     writeStream.on("error", reject);
//   });
// };

// Helper to fetch image and convert to base64
const getBase64ImageFromUrl = async (url) => {
  try {
    const response = await axios.get(url, { responseType: "arraybuffer" });
    const contentType = response.headers["content-type"];
    const base64 = Buffer.from(response.data, "binary").toString("base64");
    return `data:${contentType};base64,${base64}`;
  } catch (err) {
    console.error("❌ Failed to fetch image:", url, err.message);
    return null;
  }
};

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

  tableBody.push([
    { text: "Total Charges (RM)", colSpan: 3, alignment: "right", bold: true },
    {},
    {},
    {
      text: getInvoiceDetail.total_amount.toFixed(2), // total amount should handle buildup and unit price
      alignment: "right",
      bold: true,
    },
  ]);

  const disclaimers =
    getTemplateInfo.disclaimer_note?.map((note, i) => `${i + 1}. ${note}`) ||
    [];

  // Fetch images as base64
  const BASE_URL = "https://hiveconnect.my/api";

  const paymentProofElements = [
    { text: "Images/Pdf here:", bold: true, margin: [0, 5, 0, 5] },
  ];

  if (Array.isArray(getInvoiceDetail.payment_proof)) {
    for (const file of getInvoiceDetail.payment_proof) {
      const fileUrl = `${BASE_URL}${file.startsWith("/") ? "" : "/"}${file}`;
      const lower = fileUrl.toLowerCase();

      // 📄 If PDF → Add link
      if (lower.endsWith(".pdf")) {
        paymentProofElements.push({
          text: "View PDF",
          link: fileUrl,
          color: "blue",
          decoration: "underline",
          margin: [0, 3, 0, 3],
        });
      }

      // 🖼️ If Image → Convert to base64 and add image
      else if (
        lower.endsWith(".jpg") ||
        lower.endsWith(".jpeg") ||
        lower.endsWith(".png") ||
        lower.endsWith(".webp")
      ) {
        const base64Image = await getBase64ImageFromUrl(fileUrl);
        if (base64Image) {
          paymentProofElements.push({
            image: base64Image,
            width: 120,
            margin: [0, 3, 0, 3],
          });
        } else {
          paymentProofElements.push({
            text: "⚠️ Image not found",
            color: "red",
            italics: true,
            margin: [0, 3, 0, 3],
          });
        }
      }
    }
  } else {
    paymentProofElements.push({ text: "No proof available", italics: true });
  }

  const docDefinition = {
    content: [
      {
        table: {
          widths: ["*"],
          body: [
            [
              {
                stack: [
                  {
                    // text: "No 52, Jalan Budiman 22/1, Seksyen 22, 40300 Shah Alam, Selangor, Malaysia\nTel: 03-50312108/03-50312109 Email: vresidensi2mo@gmail.com",
                    text: `${community.communinity_name}\n${community.community_address}`,
                    style: "header",
                  },
                  { text: getInvoiceDetail.template_name, style: "header" },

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
                        {
                          text: `Invoice No: ${getInvoiceDetail.invoice_number}`,
                        },
                        `Date: ${
                          getInvoiceDetail.charge_date
                            ? moment(getInvoiceDetail.charge_date).format(
                                "YYYY-MM-DD"
                              )
                            : `${getInvoiceDetail.charge_days}th of the month`
                        }`,
                        `Payment Due: ${
                          getInvoiceDetail.due_date
                            ? moment(getInvoiceDetail.due_date).format(
                                "YYYY-MM-DD"
                              )
                            : `${getInvoiceDetail.due_days}th of the month`
                        }`,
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
                  {
                    text: "Payment Info",
                    style: "title",
                    margin: [0, 20, 0, 10],
                  },
                  {
                    columns: [
                      {
                        width: "50%",
                        stack: [
                          { text: "Payment Reference:", bold: true },
                          getInvoiceDetail.payment_description || "N/A",
                          "\n",
                          { text: "Payment Approved:", bold: true },
                          getInvoiceDetail.is_payment_approved
                            ? "✅ Approved"
                            : "❌ Not Approved",
                        ],
                      },
                      {
                        stack: [
                          {
                            text: "Proof of Payment:",
                            bold: true,
                            margin: [0, 5, 0, 5],
                          },
                          ...paymentProofElements,
                        ],
                      },
                    ],
                  },
                  "\n",
                  {
                    text: "Disclaimer Notes:",
                    bold: true,
                    margin: [0, 10, 0, 4],
                  },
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
