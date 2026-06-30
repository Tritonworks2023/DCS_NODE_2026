//const puppeteer = require("puppeteer");
const PdfPrinter = require("pdfmake");
const fs = require("fs");
const path = require("path");


// const reportPdf = async (payload) => {
//   const browser = await puppeteer.launch();
//   const page = await browser.newPage();

//   // Load your HTML content
//   const htmlContent = `
//     <html>
//       <head>
//         <style>
//           body {
//             font-family: Arial, sans-serif;
//           }
//           @page {
//             margin: 20mm 10mm;
//             size: A4;
//             @top-center {
//               content: "Report Heading";
//               font-size: 20px;
//               font-weight: bold;
//               margin-top: 10mm;
//             }
//           }
//           header {
//             position: fixed;
//             top: 0;
//             width: 100%;
//             text-align: center;
//             font-size: 20px;
//             font-weight: bold;
//           }
//           .content {
//             margin-top: 50px;
//           }
//           table {
//             width: 100%;
//             border-collapse: collapse;
//           }
//           th, td {
//             border: 1px solid black;
//             padding: 8px;
//             text-align: left;
//           }
//           tr {
//             page-break-inside: avoid;
//           }
//         </style>
//       </head>
//       <body>
//         <div class="content">
//           <table>
//             <thead>
//               <tr>
//                 <th>Header 1</th>
//                 <th>Header 2</th>
//                 <th>Header 3</th>
//               </tr>
//             </thead>
//             <tbody>
//               ${Array.from({ length: 100 })
//                 .map(
//                   (_, i) => `
//                 <tr>
//                   <td>Row ${i + 1} Cell 1</td>
//                   <td>Row ${i + 1} Cell 2</td>
//                   <td>Row ${i + 1} Cell 3</td>
//                 </tr>
//               `
//                 )
//                 .join("")}
//             </tbody>
//           </table>
//         </div>
//       </body>
//     </html>
//   `;

//   // Set the HTML content
//   await page.setContent(htmlContent, { waitUntil: "domcontentloaded" });

//   // Define the PDF options
//   const pdfOptions = {
//     path: "report.pdf",
//     format: "A4",
//     printBackground: true,
//     margin: {
//       top: "20mm",
//       right: "10mm",
//       bottom: "20mm",
//       left: "10mm",
//     },
//     displayHeaderFooter: true,
//     headerTemplate:
//       '<div style="width: 100%; text-align: center; font-size: 20px; font-weight: bold;">EXPENCE REPORTS</div>',
//     footerTemplate:
//       '<div style="width: 100%; text-align: center; font-size: 20px; font-weight: bold;">HIVE CONNECT ©</div>',
//   };

//   // Generate the PDF
//   const result = await page.pdf(pdfOptions);

//   const filePath = path.join(__dirname, "../../upload");
//   const existFolder = fs.existsSync(
//     `${filePath}/${payload.community.communinity_name}`
//   );
//   if (!existFolder) {
//     fs.mkdirSync(`${filePath}/${payload.community.communinity_name}`, {
//       recursive: true,
//     });
//   }
//   const uploadedpath = `${filePath}/${
//     payload.community.communinity_name
//   }/${moment().format("YYYY-MM-DD-HH-MM-SS")}.pdf`;
//   fs.writeFile(`${uploadedpath}`, result, (err) => {
//     if (err) {
//       console.log(err);
//     } else {
//       console.log("upload success");
//     }
//   });

//   // Close the browser
//   await browser.close();

//   return `upload/${uploadedpath.split("upload")[1]}`;
// };



const fonts = {
  Roboto: {
    normal: "Helvetica",
    bold: "Helvetica-Bold",
    italics: "Helvetica-Oblique",
    bolditalics: "Helvetica-BoldOblique",
  },
};

const reportPdf = async (payload) => {
  const printer = new PdfPrinter(fonts);

  // Build table rows
  const tableBody = [
    [
      { text: "Header 1", bold: true },
      { text: "Header 2", bold: true },
      { text: "Header 3", bold: true },
    ],
  ];

  for (let i = 1; i <= 100; i++) {
    tableBody.push([
      { text: `Row ${i} Cell 1` },
      { text: `Row ${i} Cell 2` },
      { text: `Row ${i} Cell 3` },
    ]);
  }

  const docDefinition = {
    pageSize: "A4",
    pageMargins: [30, 60, 30, 60], // [left, top, right, bottom]
    header: {
      text: "EXPENSE REPORTS",
      alignment: "center",
      fontSize: 14,
      bold: true,
      margin: [0, 20, 0, 10],
    },
    footer: (currentPage, pageCount) => ({
      text: `HIVE CONNECT © — Page ${currentPage} of ${pageCount}`,
      alignment: "center",
      fontSize: 10,
      margin: [0, 10, 0, 10],
    }),
    content: [
      {
        table: {
          headerRows: 1,
          widths: ["*", "*", "*"],
          body: tableBody,
        },
        layout: {
          hLineWidth: () => 0.5,
          vLineWidth: () => 0.5,
          paddingLeft: () => 5,
          paddingRight: () => 5,
          paddingTop: () => 5,
          paddingBottom: () => 5,
        },
      },
    ],
    defaultStyle: {
      fontSize: 9,
    },
  };

  // Save to /upload/community-name/
  const filePath = path.join(__dirname, "../../upload", payload.community.communinity_name);
  if (!fs.existsSync(filePath)) fs.mkdirSync(filePath, { recursive: true });

  const fileName = `${moment().format("YYYY-MM-DD-HH-mm-ss")}.pdf`;
  const finalPath = path.join(filePath, fileName);

  const pdfDoc = printer.createPdfKitDocument(docDefinition);
  const writeStream = fs.createWriteStream(finalPath);
  pdfDoc.pipe(writeStream);
  pdfDoc.end();

  return new Promise((resolve, reject) => {
    writeStream.on("finish", () => {
      resolve(`upload/${payload.community.communinity_name}/${fileName}`);
    });
    writeStream.on("error", reject);
  });
};

module.exports = { reportPdf };

