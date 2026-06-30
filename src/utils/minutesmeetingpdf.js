//const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");
const moment = require("moment");
const model = require("../model/index");
const mongoose = require("mongoose");
const PdfPrinter = require("pdfmake");
const ObjectId = mongoose.Types.ObjectId;

const fonts = {
  Roboto: {
    normal: "Helvetica",
    bold: "Helvetica-Bold",
    italics: "Helvetica-Oblique",
    bolditalics: "Helvetica-BoldOblique",
  },
};

const minutesMeeting = async (payload) => {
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

  const filePath = path.join(
    __dirname,
    "../../upload",
    payload.community.communinity_name
  );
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

module.exports = { minutesMeeting };
