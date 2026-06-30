//const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");
const moment = require("moment");
const model = require("../model/index");
const mongoose = require("mongoose");
const PdfPrinter = require("pdfmake");
const ObjectId = mongoose.Types.ObjectId;

// const temp = async (payload) => {
//   const browser = await puppeteer.launch({
//     headless: true,
//     // executablePath: "/usr/bin/chromium-browser",
//   });
//   const page = await browser.newPage();
//   let additionalRowHTML = "";

//   const table = `<!DOCTYPE html>
//   <html lang="en">
//   <head>
//       <meta charset="UTF-8">
//       <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       <title>Advertisement Notice</title>
//       <style>
//           body {
//               font-family: Arial, sans-serif;
//           }
//           .container {
//               max-width: 600px;
//               margin: 0 auto;
//               padding: 20px;
//               border: 1px solid #ccc;
//               border-radius: 5px;
//           }
//           h1{
//             padding-top:1.5rem;
//               text-align: center;
//             background-color: #248B87;
//             height:50px
//           }
//         h2 {
//               text-align: center;
//           }
//           p {
//               text-align: justify;
//           }
//       </style>
//   </head>
//   <body>
//       <div class="container">
//         <h1>${payload.notice_type}</h1>
//           <h2>${payload.title}</h2>
//           <p style="font-weight:bold">Dear ${payload.community.communinity_name} people's,</p>
//           <p>${payload.content}</p>
//           <p>Thank you for your attention.</p>
//           <p>Sincerely,</p>
//           <p>${payload.name}<br>${payload.position}<br><br>${payload.community.communinity_name}</p>
//       </div>
//   </body>
//   </html>
//   `;

//   console.log("========table============", table, "===========");

//   await page.setContent(table);
//   console.log("========page============", page, "======pageee  =====");
//   const pdf = await page.pdf();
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
//   fs.writeFile(`${uploadedpath}`, pdf, (err) => {
//     if (err) {
//       console.log(err);
//     } else {
//       console.log("upload success");
//     }
//   });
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

const temp = async (payload) => {
  const printer = new PdfPrinter(fonts);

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
                    text: payload.notice_type,
                    style: "header",
                    alignment: "center",
                    fillColor: "#248B87",
                    color: "white",
                    margin: [0, 10, 0, 10],
                  },
                  { text: payload.title, style: "title", alignment: "center" },
                  {
                    text: `Dear ${payload.community.communinity_name} people's,\n`,
                    bold: true,
                    margin: [0, 10, 0, 0],
                  },
                  { text: payload.content, margin: [0, 0, 0, 10] },
                  { text: "Thank you for your attention.\n" },
                  { text: "Sincerely," },
                  {
                    text: `${payload.name}\n${payload.position}\n\n${payload.community.communinity_name}`,
                    margin: [0, 10, 0, 0],
                  },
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
          paddingLeft: () => 15,
          paddingRight: () => 15,
          paddingTop: () => 10,
          paddingBottom: () => 10,
        },
        margin: [0, 20, 0, 0],
      },
    ],
    styles: {
      header: {
        fontSize: 14,
        bold: true,
      },
      title: {
        fontSize: 13,
        italics: true,
        margin: [0, 10, 0, 10],
      },
    },
    defaultStyle: {
      fontSize: 10,
    },
  };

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

module.exports = { temp };
