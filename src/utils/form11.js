const PdfPrinter = require("pdfmake");
const fs = require("fs");
const path = require("path");
const moment = require("moment");

// Optional: require your models here if you want DB data
// const invoiceModel = require("../model/invoice.model");
// const communityModel = require("../model/community_management.model");

const generateForm11 = async (formData) => {
  try {
    // 🔹 Font setup
    const fonts = {
      Roboto: {
        normal: "Helvetica",
        bold: "Helvetica-Bold",
        italics: "Helvetica-Oblique",
        bolditalics: "Helvetica-BoldOblique",
      },
    };

    const printer = new PdfPrinter(fonts);

    // 🔹 Default data (for testing)
    const data = formData || {
      owner_name:
        "IHSANULLAH KAMALI A/L KIFAYATULLAH KAMALI & MARYAM D/O MOHAMMAD",
      address:
        "E3A-3A SURIAN CONDOMINIUM\nJALAN PJU 7/12B,\nMUTIARA DAMANSARA\n47800 PETALING JAYA, SELANGOR",
      parcel_no: "B-10-A02",
      block_no: "BWA",
      development_name: "Armanee Terrace Condominium",
      development_address:
        "No. 8, Jalan PJU 8/1, Bandar Damansara Perdana, 47820 Petaling Jaya, Selangor",
      charges_amount: "33,563.03",
      sinking_fund: "3,070.52",
      interest_amount: "8,178.89",
      total_amount: "44,812.44",
      date: "2025-10-31",
      manager_name: "Balan",
      designation: "Building Manager",
      community_name: "Armanee Terrace JMB",
    };

    // 🔹 PDF layout definition
    const docDefinition = {
      pageSize: "A4",
      pageMargins: [50, 60, 50, 60],
      defaultStyle: {
        fontSize: 11,
        lineHeight: 1.2,
      },
      content: [
        {
          text: "P.U. (A) 107",
          alignment: "right",
          bold: true,
          margin: [0, 0, 0, 10],
        },
        {
          text: [
            { text: "STRATA MANAGEMENT ACT 2013\n", bold: true },
            {
              text: "STRATA MANAGEMENT (MAINTENANCE AND MANAGEMENT) REGULATIONS 2015\n",
              bold: true,
            },
            { text: "FORM 11\n", bold: true },
            { text: "(Regulation 20)\n\n", italics: true },
            {
              text: "NOTICE TO DEMAND PAYMENT OF SUM DUE BY PURCHASER OR PARCEL OWNER\n\n",
              bold: true,
            },
          ],
          alignment: "center",
        },
        {
          text: `To:\n${data.owner_name}\n${data.address}\n\nParcel No./Unit No.: ${data.parcel_no}   Block No.: ${data.block_no}\nName of development area: ${data.development_name}, ${data.development_address}\n\n`,
        },
        {
          text: "WHEREAS you have committed a breach of provisions of the Strata Management Act 2013 (“the Act”) by -\n",
        },
        {
          ol: [
            {
              text: [
                "Failing to pay to the Joint Management Body under subsection 25(6) of the Act:",
                {
                  ul: [
                    `Charges in the sum of RM ${data.charges_amount};`,
                    `Contribution to the sinking fund in the sum of RM ${data.sinking_fund};`,
                    `Interests for late payment of the Charges and contribution to sinking fund in the sum of RM ${data.interest_amount};`,
                  ],
                },
              ],
            },
            "Failing to fully discharge your liability in respect of the amount of money lawfully incurred by the joint management body under subsection 21(4) of the Act and/or subsection 33(1) of the Act which is guaranteed by you as a parcel owner, in the sum of RM .................",
          ],
        },
        {
          text: `\nAND WHEREAS the said sum of RM ${data.total_amount} has become recoverable from you by virtue of the provisions of the Act mentioned above;\n`,
        },
        {
          text: `We as joint management body, by virtue of the powers conferred by subsection 34(1) of the Act hereby demand payment of the sum due within the period of fourteen (14) days from the date of service of this notice, failing which we may file a summons or claim in a court of competent jurisdiction or in the Strata Management Tribunal for recovery of the said sum, or as an alternative, resort to recovery under section 35 of the Act for attachment of movable property.\n`,
        },
        {
          text: `AND TAKE FURTHER NOTICE that any purchaser or parcel owner who, without reasonable excuse, fails to comply with this notice commits an offence under subsection 34(3) of the Act and shall on conviction, be liable to a fine not exceeding five thousand ringgit or to imprisonment for a term not exceeding three years or to both, and in the case of a continuing offence, to a further fine not exceeding fifty ringgit for every day or part thereof during which the offence continues after conviction.\n\n`,
        },
        {
          columns: [
            { width: "*", text: "" },
            {
              width: "auto",
              stack: [
                {
                  text: `Dated: ${moment(data.date).format("DD/MM/YYYY")}\n\n`,
                  bold: true,
                },
                { text: `Name: ${data.manager_name}\n` },
                { text: `Designation: ${data.designation}\n` },
                { text: `${data.community_name}`, bold: true },
              ],
            },
          ],
        },
      ],
    };

    // 🔹 Create output directory
    const dirPath = path.join(__dirname, "../upload/form11");
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

    // 🔹 File path
    const fileName = `FORM11_${moment(data.date).format("YYYYMMDD")}_${
      data.parcel_no
    }.pdf`;
    const filePath = path.join(dirPath, fileName);

    // 🔹 Generate PDF
    const pdfDoc = printer.createPdfKitDocument(docDefinition);
    pdfDoc.pipe(fs.createWriteStream(filePath));
    pdfDoc.end();

    pdfDoc.on("end", async () => {
      console.log(`✅ FORM 11 created: ${fileName}`);
      // Optionally update database record here
      // await invoiceModel.findByIdAndUpdate(id, { pdf_path: filePath });
    });
  } catch (error) {
    console.error("❌ Error generating FORM 11:", error);
  }
};

// Export for use elsewhere
module.exports = { generateForm11 };
