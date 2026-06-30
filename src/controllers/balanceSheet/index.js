const express = require("express");

const PdfPrinter = require("pdfmake");
const fs = require("fs");
const path = require("path");
const router = express.Router();

const balanceSheetModel = require("../../model/balanceSheet.model");
const { default: mongoose } = require("mongoose");
const liabilitiesModel = require("../../model/liabilities.model");
const assetModel = require("../../model/asset.model");
const { communityManagementModel } = require("../../model");

router.post("/create", async (req, res) => {
  try {
    const data = await balanceSheetModel.create(req.body);
    res.status(200).json({
      Status: "Success",
      Message: "Balance Sheet created successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      Status: "Failed",
      Message: "Error creating balance sheet",
      Code: 400,
    });
  }
});

router.get("/record/pdf", async (req, res) => {
  try {
    const { community_id, month, year } = req.query;

    if (!community_id || !mongoose.Types.ObjectId.isValid(community_id)) {
      return res
        .status(400)
        .json({ Status: "Failed", Message: "Invalid community_id", Code: 400 });
    }

    const community = await communityManagementModel
      .findById(community_id)
      .lean();
    const communityName = community?.communinity_name || "";
    const communityAddress = community?.community_address || "";

    const matchCommon = {
      community_id: new mongoose.Types.ObjectId(community_id),
    };

    const dateFilter = {};
    if (month && !year) {
      const [mm, yyyy] = month.split("-");
      const startDate = new Date(`${yyyy}-${mm}-01T00:00:00.000Z`);
      const endDate = new Date(startDate);
      endDate.setMonth(startDate.getMonth() + 1);
      endDate.setDate(0);
      endDate.setHours(23, 59, 59, 999);
      dateFilter.createdAt = { $gte: startDate, $lte: endDate };
    } else if (year && !month) {
      const startYear = new Date(`${year}-01-01T00:00:00.000Z`);
      const endYear = new Date(`${year}-12-31T23:59:59.999Z`);
      dateFilter.createdAt = { $gte: startYear, $lte: endYear };
    }

    const assetMatch = { ...matchCommon, is_active: true, ...dateFilter };
    const balanceMatch = { ...matchCommon, is_active: true, ...dateFilter };
    const liabilityMatch = { ...matchCommon, is_active: true, ...dateFilter };

    const assets = await assetModel
      .find(assetMatch, { asset_name: 1, cost: 1 })
      .lean();
    const fixedAssets = assets.map((item) => ({
      name: item.asset_name,
      amount: item.cost,
    }));

    const balances = await balanceSheetModel
      .find(balanceMatch, { current_asset_name: 1, amount: 1, createdAt: 1 })
      .lean();

    // updated code to print month for year
    // Helper to get month name
    const monthNames = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    // Add month to each record
    const currentAssets = balances.map((item) => {
      const month = item.createdAt
        ? monthNames[new Date(item.createdAt).getMonth()]
        : "";
      return {
        name: `${item.current_asset_name}${month ? " (" + month + ")" : ""}`,
        amount: item.amount,
      };
    });
    // const currentAssets = balances.map(item => ({ name: item.current_asset_name, amount: item.amount }));

    // Fetch Liabilities
    const liabilities = await liabilitiesModel
      .find(liabilityMatch, { liability_name: 1, amount: 1, createdAt: 1 })
      .lean();

    const liabilityList = liabilities.map((item) => {
      const month = item.createdAt
        ? monthNames[new Date(item.createdAt).getMonth()]
        : "";
      return {
        name: `${item.liability_name}${month ? " (" + month + ")" : ""}`,
        amount: item.amount,
      };
    });

    const totalFixedAssets = fixedAssets.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    );
    const totalCurrentAssets = currentAssets.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    );
    const totalLiabilities = liabilityList.reduce(
      (sum, item) => sum + (item.amount || 0),
      0
    );

    const netAssets = totalFixedAssets + totalCurrentAssets - totalLiabilities;

    const fonts = {
      Roboto: {
        normal: "Helvetica",
        bold: "Helvetica-Bold",
        italics: "Helvetica-Oblique",
        bolditalics: "Helvetica-BoldOblique",
      },
    };

    const printer = new PdfPrinter(fonts);

    const buildSection = (title, items) => {
      const total = items.reduce((sum, item) => sum + (item.amount || 0), 0);
      const body = items.map((item) => [
        { text: item.name },
        { text: item.amount.toFixed(2), alignment: "right" },
      ]);
      body.push([
        { text: "Total", bold: true },
        { text: total.toFixed(2), alignment: "right", bold: true },
      ]);
      return [
        { text: title, style: "sectionHeader", margin: [0, 10, 0, 2] },
        {
          text: "(All amounts in RM)",
          alignment: "right",
          italics: true,
          margin: [0, 0, 0, 5],
          fontSize: 8,
        },
        {
          table: {
            widths: ["*", "auto"],
            body: body,
          },
          layout: "lightHorizontalLines",
        },
      ];
    };

    const docDefinition = {
      content: [
        { text: communityName, style: "header" },
        { text: communityAddress, style: "subheader" },
        { text: "Balance Sheet", style: "title" },
        {
          text: month ? `For the month of ${month}` : `For the year ${year}`,
          style: "period",
        },
        ...buildSection("Fixed Assets", fixedAssets),
        ...buildSection("Current Assets", currentAssets),
        ...buildSection("Liabilities", liabilityList),
        {
          columns: [
            { text: "Net Assets", bold: true, fontSize: 12 },
            {
              text: netAssets.toFixed(2),
              alignment: "right",
              bold: true,
              fontSize: 12,
            },
          ],
          margin: [0, 10, 0, 0],
        },
      ],
      styles: {
        header: { fontSize: 14, bold: true, alignment: "center" },
        subheader: { fontSize: 9, alignment: "center", margin: [0, 0, 0, 10] },
        title: {
          fontSize: 12,
          bold: true,
          alignment: "center",
          margin: [0, 10, 0, 5],
        },
        period: { fontSize: 10, alignment: "center", margin: [0, 0, 0, 15] },
        sectionHeader: { fontSize: 11, bold: true, margin: [0, 10, 0, 5] },
      },
      defaultStyle: {
        fontSize: 9,
      },
    };

    const fileName = `BalanceSheet_${Date.now()}.pdf`;
    const dirPath = path.join(__dirname, "../../upload/balance_sheets");
    if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });

    const filePath = path.join(dirPath, fileName);
    const pdfDoc = printer.createPdfKitDocument(docDefinition);
    const writeStream = fs.createWriteStream(filePath);

    pdfDoc.pipe(writeStream);
    pdfDoc.end();

    writeStream.on("finish", () => {
      return res.status(200).json({
        Status: "Success",
        Code: 200,
        Message: "Balance Sheet PDF generated",
        PdfLink: `${req.protocol}://${req.get(
          "host"
        )}/api/upload/balance_sheets/${fileName}`,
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
      .json({ Status: "Failed", Message: "Internal Server Error", Code: 500 });
  }
});

router.get("/report", async (req, res) => {
  try {
    const { community_id, month, year } = req.query;

    if (!community_id || !mongoose.Types.ObjectId.isValid(community_id)) {
      return res
        .status(400)
        .json({ Status: "Failed", Message: "Invalid community_id", Code: 400 });
    }

    const matchCommon = {
      community_id: new mongoose.Types.ObjectId(community_id),
      is_active: true,
    };
    const dateFilter = {};

    if (month && !year) {
      // Month-wise filter (expecting month in 'MM-YYYY' format)
      const [mm, yyyy] = month.split("-");
      if (!mm || !yyyy) {
        return res.status(400).json({
          Status: "Failed",
          Message: "Invalid month format. Use MM-YYYY",
          Code: 400,
        });
      }
      const startDate = new Date(`${yyyy}-${mm}-01T00:00:00.000Z`);
      const endDate = new Date(startDate);
      endDate.setMonth(startDate.getMonth() + 1);
      endDate.setDate(0);
      endDate.setHours(23, 59, 59, 999);
      dateFilter.createdAt = { $gte: startDate, $lte: endDate };
    } else if (year && !month) {
      // Year-wise filter (expecting year like '2024')
      const startDate = new Date(`${year}-01-01T00:00:00.000Z`);
      const endDate = new Date(`${year}-12-31T23:59:59.999Z`);
      dateFilter.createdAt = { $gte: startDate, $lte: endDate };
    }

    const finalMatch = Object.keys(dateFilter).length
      ? { ...matchCommon, ...dateFilter }
      : matchCommon;

    // Fixed Assets
    const assets = await assetModel
      .find(finalMatch, { asset_name: 1, cost: 1 })
      .lean();
    const fixedAssets = assets.map((item) => ({
      asset_name: item.asset_name,
      cost: item.cost,
    }));

    // Current Assets
    const balances = await balanceSheetModel
      .find(finalMatch, { current_asset_name: 1, amount: 1 })
      .lean();
    const currentAssets = balances.map((item) => ({
      current_asset_name: item.current_asset_name,
      amount: item.amount,
    }));

    // Liabilities
    const liabilities = await liabilitiesModel
      .find(finalMatch, { liability_name: 1, amount: 1 })
      .lean();
    const liabilityList = liabilities.map((item) => ({
      liability_name: item.liability_name,
      amount: item.amount,
    }));

    res.status(200).json({
      Status: "Success",
      Message: "Balance Sheet Report Fetched Successfully",
      Code: 200,
      Data: {
        fixed_assets: fixedAssets,
        current_assets: currentAssets,
        liabilities: liabilityList,
      },
    });
  } catch (error) {
    console.log("error", error);
    console.error(error);
    res
      .status(500)
      .json({ Status: "Failed", Message: "Internal Server Error", Code: 500 });
  }
});

router.get("/list", async (req, res) => {
  try {
    const communityId = req.query.community_id;
    const matchQuery = { is_active: true };
    if (communityId && mongoose.Types.ObjectId.isValid(communityId)) {
      matchQuery.community_id = new mongoose.Types.ObjectId(communityId);
    }
    const data = await balanceSheetModel
      .find(matchQuery)
      .sort({ createdAt: -1 });
    res.status(200).json({
      Status: "Success",
      Message: "Balance Sheet list fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error fetching balance sheet list",
      Code: 400,
    });
  }
});

router.get("/getbyid/:id", async (req, res) => {
  try {
    const data = await balanceSheetModel.findById(req.params.id);
    if (!data) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Record not found",
        Code: 404,
      });
    }
    res.status(200).json({
      Status: "Success",
      Message: "Balance Sheet fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error fetching record",
      Code: 400,
    });
  }
});
router.put("/update/:id", async (req, res) => {
  try {
    const updated = await balanceSheetModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Record not found",
        Code: 404,
      });
    }
    res.status(200).json({
      Status: "Success",
      Message: "Balance Sheet updated",
      Data: updated,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error updating record",
      Code: 400,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleted = await balanceSheetModel.findByIdAndUpdate(
      req.params.id,
      { is_active: false },
      { new: true }
    );
    if (!deleted) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Record not found",
        Code: 404,
      });
    }
    res.status(200).json({
      Status: "Success",
      Message: "Balance Sheet soft deleted",
      Data: deleted,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error deleting record",
      Code: 400,
    });
  }
});

///////////////////////////////////////////////////////////////////////////////

module.exports = router;
