const mongoose = require("mongoose");
const communityManagementModel = require("../model/community_management.model");
const flatManagementModel = require("../model/flat_management.model");
const userManagementModel = require("../model/user_management.model");
const path = require("path");
const xlsx = require("xlsx");
const { qrcodeWithBottomText, qrcodeGenerator1 } = require("./qrcode");
const pointtrackModel = require("../model/pointtrack.model");
const balancesheetModel = require("../model/balanceSheet.model");
const liabilityModel = require("../model/liabilities.model");
const transactionCodeModel = require("../model/transactioncode.model");
const securityManagementModel = require("../model/security_management.model");
const fs = require("fs");
const QRCode = require("qrcode");
const PDFDocument = require("pdfkit");
const employeeManagementModel = require("../model/employee_management.model");
const payrolDetailsModel = require("../model/payroll_details.model");
const supplierTransactionCodeModel = require("../model/supplier_transaction_code");
const bankAccountNumberModel = require("../model/bank_account_number.model");

function extractNumbers(input) {
  const match = input.match(/\d+/g); // find all number groups
  return match ? match.join("") : ""; // combine them into one string
}
/*
// upload tenant data
const uploadUserExcelData = async (fileName) => {
  try {
    const readFilePath = path.join(__dirname, fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);

    // Get sheets
    const sheetName1 = workbook.SheetNames[0]; // Owners
    const sheetName2 = workbook.SheetNames[1]; // Tenants
    const sheetName3 = workbook.SheetNames[2]; // Parking

    const ownerSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName1], { header: "A" })
      .slice(1);
    const tenantSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName2], { header: "A" })
      .slice(1);
    const parkingSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName3], { header: "A" })
      .slice(1);

    const records = [];
    const missedOwners = [];

    // Helper: clean phone numbers
    const removePrefix = (num) => {
      if (!num) return "";
      const str = num.toString();
      return str.startsWith("60") ? str.slice(2) : str;
    };

    // Loop through tenants
    for (const tenant of tenantSheet) {
      const unitNo = tenant["A"]?.trim();
      if (!unitNo) continue;

      // ✅ Find matching owner by unit number
      const matchedOwner = ownerSheet.find((o) => o["A"]?.trim() === unitNo);
      if (!matchedOwner) {
        missedOwners.push(unitNo);
        continue;
      }

      // ✅ Get parking info
      const vehicleNumbers = [];
      const parkingLots = [];
      for (const p of parkingSheet) {
        if (p["A"]?.trim() === unitNo) {
          if (p["B"]) vehicleNumbers.push(p["B"]);
          if (p["C"]) parkingLots.push(p["C"]);
        }
      }

      // ✅ Get flat info from DB
      const flatInfo = await flatManagementModel.findOne({ flat_no: unitNo });

      // ✅ Construct owner_info object
      // const ownerNumber = extractNumbers()
      const ownerInfo = {
        owner_name: matchedOwner["D"] || "",
        owner_contact_no: removePrefix(matchedOwner["S"]) || "",
        owner_email: matchedOwner["V"] || "",
        identification_number: matchedOwner["E"] || "",
        nationality: matchedOwner["Q"] || "",
      };
      if (tenant["N"]?.length > 0) {
        mobileNumber = extractNumbers(tenant["N"]);
      } else {
        mobileNumber = "6099999999";
      }

      // ✅ Build tenant record
      records.push({
        community_id: new mongoose.Types.ObjectId("68cd9480f3a0c6b017d0c898"),
        resident_name: tenant["F"] || "",
        password: "12345678",
        resident_contact_no: removePrefix(mobileNumber),
        country_code: "+60",
        flat_id: flatInfo?._id || null,
        user_type: new mongoose.Types.ObjectId("6690f6b6bfae2a8bfa88d71e"), // TENANT user type id
        house_type: new mongoose.Types.ObjectId("662bd479ce794e1eac8ef487"),
        date_of_moving_in: null,
        date_of_moving_out: null,
        residency_status: null,
        relation_type: "",
        is_community_admin: false,
        is_commitee_member: false,
        fb_token: "",
        is_active: true,
        parking_slot_id: null,
        user_type_name: "TENANT",
        owner_details: ownerInfo,
        identification_number: tenant["E"] || "-",
        tax_identification_number: tenant["F"] || "",
        agreement_start_date: null,
        agreement_end_date: null,
        nationality: tenant["G"] || "",
        email: tenant["R"] || "",
        additional_info: {
          property_no: tenant["A"],
          build_up: tenant["B"],
          share_unit: tenant["C"],
          addr1: tenant["H"] || "",
          addr2: tenant["I"] || "",
          addr3: tenant["J"] || "",
          addr4: tenant["K"] || "",
          nationality: tenant["G"] || "",
          vehicle_no: vehicleNumbers,
          parking_lot: parkingLots,
        },
      });
    }

    if (records.length > 0) {
      await userManagementModel.insertMany(records);
    }

    console.log(`✅ Uploaded ${records.length} tenants successfully.`);
    if (missedOwners.length > 0) {
      console.warn(`⚠️ Missing owners for units:`, missedOwners);
    }

    return "success";
  } catch (error) {
    console.error("❌ uploadUserExcelData error:", error);
    throw error;
  }
};
*/

const uploadUserExcelData = async (fileName) => {
  try {
    const readFilePath = path.join(__dirname, fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);

    // Get sheets
    const sheetName1 = workbook.SheetNames[2]; // Owners
    // const sheetName2 = workbook.SheetNames[1]; // Tenants
    // const sheetName3 = workbook.SheetNames[2]; // Parking

    // Convert to JSON & ignore header
    const ownerSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName1], { header: "A" })
      // .filter((_, i) => i > 0 && _["A"]);
    // const tenantSheet = xlsx.utils
    //   .sheet_to_json(workbook.Sheets[sheetName2], { header: "A" })
    //   .filter((_, i) => i > 0 && _["A"]);
    // const parkingSheet = xlsx.utils
    //   .sheet_to_json(workbook.Sheets[sheetName3], { header: "A" })
    //   .filter((_, i) => i > 0 && _["A"]);

    const tenantRecords = [];
    const residentRecords = [];
    const missedOwners = [];

    const removePrefix = (num) => {
      if (!num) return "";
      const str = num.toString();
      return str.startsWith("0") ? str.slice(1) : str;
    };

    const extractNumbers = (str) => {
      if (!str) return "";
      const digits = str.replace(/\D/g, "");
      return digits || "";
    };
/*
    // ============ TENANT RECORD INSERTION ============
    for (const tenant of tenantSheet) {
      const unitNo = tenant["A"]?.trim();
      if (!unitNo) continue;

      // ✅ Find matching owner by unit number
      const matchedOwner = ownerSheet.find((o) => o["A"]?.trim() === unitNo);
      if (!matchedOwner) {
        missedOwners.push(unitNo);
        continue;
      }

      // ✅ Get parking info
      const vehicleNumbers = [];
      const parkingLots = [];
      for (const p of parkingSheet) {
        if (p["A"]?.trim() === unitNo) {
          if (p["B"]) vehicleNumbers.push(p["B"]);
          if (p["C"]) parkingLots.push(p["C"]);
        }
      }

      const flatInfo = await flatManagementModel.findOne({ flat_no: unitNo });
      let mobileNumber;
      if (typeof tenant["N"] === "string") {
        mobileNumber =
          tenant["N"]?.length > 0 ? extractNumbers(tenant["N"]) : "6099999999";
      } else {
        mobileNumber = tenant["N"];
      }
      // const mobileNumber =
      //   tenant["N"]?.length > 0 ? extractNumbers(tenant["N"]) : "6099999999";

      const ownerInfo = {
        owner_name: matchedOwner["D"] || "",
        owner_contact_no: removePrefix(matchedOwner["S"]) || "",
        owner_email: matchedOwner["V"] || "",
        identification_number: matchedOwner["E"] || "",
        nationality: matchedOwner["Q"] || "",
      };
      if (unitNo === "B-03-B05") {
        console.log(unitNo);
      }

      tenantRecords.push({
        community_id: new mongoose.Types.ObjectId("68cd9480f3a0c6b017d0c898"),
        resident_name: tenant["F"] || "",
        password: "12345678",
        resident_contact_no: removePrefix(mobileNumber),
        country_code: "+60",
        flat_id: flatInfo?._id || null,
        user_type: new mongoose.Types.ObjectId("6690f6b6bfae2a8bfa88d71e"), // TENANT
        house_type: new mongoose.Types.ObjectId("662bd479ce794e1eac8ef487"),
        date_of_moving_in: null,
        date_of_moving_out: null,
        // residency_status: null,
        relation_type: "",
        is_community_admin: false,
        is_commitee_member: false,
        fb_token: "",
        is_active: true,
        parking_slot_id: null,
        user_type_name: "TENANT",
        owner_details: ownerInfo,
        identification_number: tenant["E"] || "-",
        tax_identification_number: tenant["F"] || "",
        agreement_start_date: null,
        agreement_end_date: null,
        nationality: tenant["G"] || "",
        email: tenant["R"] || "",
        additional_info: {
          property_no: tenant["A"],
          build_up: tenant["B"],
          share_unit: tenant["C"],
          addr1: tenant["H"] || "",
          addr2: tenant["I"] || "",
          addr3: tenant["J"] || "",
          addr4: tenant["K"] || "",
          nationality: tenant["G"] || "",
          vehicle_no: vehicleNumbers,
          parking_lot: parkingLots,
        },
      });
    }

    // ✅ Insert tenant data
    if (tenantRecords.length > 0) {
      await userManagementModel.insertMany(tenantRecords);
      console.log(`✅ Inserted ${tenantRecords.length} tenant records.`);
    }
*/
    // ============ RESIDENT (OWNER) INSERTION ============
    for (const owner of ownerSheet) {
      const unitNo = owner["A"]?.trim();
      if (!unitNo) continue;
/*
      // If this unit is already rented (has tenant), skip
      const tenantExists = tenantSheet.find((t) => t["A"]?.trim() === unitNo);
      if (tenantExists) continue;
*/
      // ✅ Get parking info
      const vehicleNumbers = [];
      const parkingLots = [];
      // for (const p of parkingSheet) {
      //   if (p["A"]?.trim() === unitNo) {
      //     if (p["B"]) vehicleNumbers.push(p["B"]);
      //     if (p["C"]) parkingLots.push(p["C"]);
      //   }
      // }

      const flatInfo = await flatManagementModel.findOne({ flat_no: unitNo });
      if (typeof owner["C"] === "string") {
        ownerMobile =
          owner["C"]?.length > 0 ? extractNumbers(owner["C"]) : "6099999999";
      } else {
        ownerMobile = owner["C"];
      }

      if (unitNo === "B-03-B05") {
        console.log(unitNo);
      }
      residentRecords.push({
        community_id: new mongoose.Types.ObjectId("695d3e9aad545fb02a15e771"),
        resident_name: owner["B"] || "",
        password: "$2b$10$s2Qq4rCSPRrMaJeextCWZ.S666jzc1bThfZswO53MeiznoZEEKUjy",
        resident_contact_no: removePrefix(ownerMobile),
        country_code: "+60",
        flat_id: flatInfo?._id || null,
        user_type: new mongoose.Types.ObjectId("695d3eede07c06f39a823e5c"), // OWNER/RESIDENT
        house_type: new mongoose.Types.ObjectId("662bd479ce794e1eac8ef487"),
        date_of_moving_in: null,
        date_of_moving_out: null,
        // residency_status: "OWNER",
        relation_type: "",
        is_community_admin: false,
        is_commitee_member: false,
        fb_token: "",
        is_active: true,
        parking_slot_id: null,
        user_type_name: "RESIDENT",
        owner_details: null, // owner record = self
        identification_number: owner["E"] || "-",
        tax_identification_number: owner["F"] || "",
        agreement_start_date: null,
        agreement_end_date: null,
        nationality: owner["Q"] || "",
        email: owner["V"] || "",
        additional_info: {
          property_no: owner["A"],
          build_up: owner["B"],
          share_unit: owner["C"],
          addr1: owner["M"] || "",
          addr2: owner["N"] || "",
          addr3: owner["O"] || "",
          addr4: owner["P"] || "",
          nationality: owner["Q"] || "",
          vehicle_no: vehicleNumbers,
          parking_lot: parkingLots,
        },
      });
    }

    // ✅ Insert residents (owners without tenants)
    if (residentRecords.length > 0) {
      await userManagementModel.insertMany(residentRecords);
      console.log(
        `✅ Inserted ${residentRecords.length} resident (owner) records.`
      );
    }

    console.log("🎉 Upload completed successfully.");
    if (missedOwners.length > 0) {
      console.warn("⚠️ Missing owners for tenant units:", missedOwners);
    }

    return "success";
  } catch (error) {
    console.error("❌ uploadUserExcelData error:", error);
    throw error;
  }
};

const condoUploadData = async (payload) => {
  const readFilePath = path.join(__dirname, payload.fileName);
  const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
  const sheetName1 = workbook.SheetNames[0];
  const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
    header: "A",
  });
  const record = [];
  const getCommunityInfo = await communityManagementModel.findOne({
    _id: new mongoose.Types.ObjectId(payload.community_id),
  });
  if (!getCommunityInfo) throw new Error("Invalid community_id.");
  data.forEach(async (el) => {
    const num = el["A"];
    const block = `BLOCK ${num.split("-")[0]}`;
    // const wingExtract = `${num.split("-")[2]}`;
    // const wing = wingExtract.split("")[0];
    const BLOCK = block.toUpperCase();
    // const WING = `WING ${wing.toUpperCase()}`;
    const level = num.split("-")[1];

    record.push({
      community_id: payload.community_id,
      terminology: getCommunityInfo.flat_terminology,
      sub_terminology_id: null, //getCommunityInfo.sub_terminology,
      terminology_no: BLOCK || "",
      floor_no: level,
      no_of_flat: "",
      flat_no: num,
      is_occupied: false,
      sub_terminology_no: ""//WING || "",
    });
  });
  await flatManagementModel.insertMany(record);
  return "success";
};

const securityUploadData = async (fileName) => {
  const readFilePath = path.join(__dirname, fileName);
  const workbook = xlsx.readFile(`${readFilePath}.xls`);
  const sheetName1 = workbook.SheetNames[0];
  const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
    header: "A",
  });
  const record = [];
  data.forEach(async (el) => {
    const num = el["B"];
    const removePrefix = (num) => {
      let str = num.toString();
      if (str.startsWith("60")) {
        return str.slice(2);
      }
      return str;
    };

    record.push({
      community_id: "68cd9480f3a0c6b017d0c898",
      resident_name: el["A"],
      password: "12345678",
      resident_contact_no: removePrefix(num),
      country_code: "+60",
      flat_id: "68ca80aa2d1fbd84f6f4a53c",
      user_type: "6690f6b6bfae2a8bfa88d71e",
      house_type: "662bd479ce794e1eac8ef487",
      date_of_moving_in: "2025-09-18T16:00:00.000Z",
      date_of_moving_out: null,
      residency_status: null,
      relation_type: "",
      is_community_admin: false,
      is_commitee_member: false,
      fb_token: "",
      parking_slot_id: "68861f7e49efef36c78d27dc",
      terminology_name: "BLOCK A",
      floor_no: "A-01",
      flat_no: "A02",
      user_type_name: "TENANT",
    });
  });
  await model.userMangemnetModel.insertMany(record);
  return "success";
};

const pointTrackingUploadData = async (payload) => {
  const readFilePath = path.join(__dirname, payload.fileName);
  const workbook = xlsx.readFile(`${readFilePath}.xls`);
  const sheetName1 = workbook.SheetNames[1];
  const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
    header: "A",
  });

  const record = [];

  for (const el of data) {
    const newId = new mongoose.Types.ObjectId();
    const qr = await qrcodeWithBottomText(newId.toString(), el["A"]);

    record.push({
      _id: newId.toString(),
      community_id: "68cd9480f3a0c6b017d0c898",
      description: "",
      point_name: el["A"],
      terminology_type: el["B"],
      sub_terminology_type: el["C"],
      qrcode: qr,
    });
  }

  await pointtrackModel.insertMany(record);
  return "success";
};

const generateQrDoc = async () => {
  const qrList = await pointtrackModel.find({}, { qrcode: 1, _id: 0 }).lean();

  const doc = new PDFDocument({
    size: "A4",
    margin: 20, // small margin for printer-safe layout
  });

  const output = fs.createWriteStream("qr_grid_9_per_page.pdf");
  doc.pipe(output);

  const qrSize = 95; // each QR image size in px
  const cols = 4; // 3 columns per row
  const rows = 5; // 3 rows per page
  const spacingX = 50; // horizontal gap
  const spacingY = 65; // vertical gap
  const startX = 40;
  const startY = 60;

  for (let i = 0; i < qrList.length; i++) {
    const indexInPage = i % (cols * rows);
    const row = Math.floor(indexInPage / cols);
    const col = indexInPage % cols;

    const x = startX + col * (qrSize + spacingX);
    const y = startY + row * (qrSize + spacingY);

    // add new page for every 9 images
    if (indexInPage === 0 && i > 0) doc.addPage();

    const base64Data = qrList[i].qrcode.replace(/^data:image\/\w+;base64,/, "");
    const imgBuffer = Buffer.from(base64Data, "base64");
    doc.image(imgBuffer, x, y, { width: qrSize, height: qrSize });
  }

  doc.end();

  output.on("finish", () => {
    console.log("✅ PDF created: qr_grid_9_per_page.pdf");
  });
};

// insert current assets

const currentAssetUploadData = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
    const sheetName1 = workbook.SheetNames[0]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];

    for (const el of data) {
      const assetName = el["A"];
      const year = parseInt(el["N"]);

      if (!assetName || !year) continue;

      const months = [
        el["B"],
        el["C"],
        el["D"],
        el["E"],
        el["F"],
        el["G"],
        el["H"],
        el["I"],
        el["J"],
        el["K"],
        el["L"],
        el["M"],
      ];

      months.forEach((amount, index) => {
        if (amount !== undefined && amount !== null && amount !== "") {
          const createdAt = new Date(
            `${year}-${String(index + 1).padStart(2, "0")}-01`
          );

          record.push({
            community_id: "68cd9480f3a0c6b017d0c898",
            current_asset_name: assetName,
            amount: parseFloat(amount.toString().replace(/,/g, "")) || 0,
            createdAt: createdAt,
          });
        }
      });
    }

    await balancesheetModel.insertMany(record);
    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};

// insert current assets

const liabilityUploadData = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
    const sheetName1 = workbook.SheetNames[0]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];

    for (const el of data) {
      const assetName = el["A"];
      const year = parseInt(el["N"]);

      if (!assetName || !year) continue;

      const months = [
        el["B"],
        el["C"],
        el["D"],
        el["E"],
        el["F"],
        el["G"],
        el["H"],
        el["I"],
        el["J"],
        el["K"],
        el["L"],
        el["M"],
      ];

      months.forEach((amount, index) => {
        if (amount !== undefined && amount !== null && amount !== "") {
          const createdAt = new Date(
            `${year}-${String(index + 1).padStart(2, "0")}-01`
          );

          record.push({
            community_id: "68cd9480f3a0c6b017d0c898",
            liability_name: assetName,
            amount: parseFloat(amount.toString().replace(/,/g, "")) || 0,
            createdAt: createdAt,
          });
        }
      });
    }

    await liabilityModel.insertMany(record);
    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};

// transaction code upload

const transactionCodeUploadData = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
    const sheetName1 = workbook.SheetNames[0]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];

    for (const el of data) {
      const tranxCode = el["A"];
      const tranxDesc = el["B"];
      const tranxType = el["C"];
      const billedTo = el["D"];
      const chargeInterest = el["E"];
      const depositType = el["F"];
      const term = el["G"];

      record.push({
        communityId: "68cd9480f3a0c6b017d0c898",
        transc_code: tranxCode || "",
        description: tranxDesc || "",
        transc_type: tranxType || "",
        deposit_term: term || "",
        bill_to: billedTo || "",
        charge_iterest: chargeInterest || "",
        deposit_type: depositType || "",
      });
    }

    await transactionCodeModel.insertMany(record);
    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};

// generateQrDoc()

// get missed datas by matching parking

const findMissingUnits = async (fileName) => {
  try {
    const readFilePath = path.join(__dirname, fileName.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);

    // ✅ Get sheets
    const sheetName1 = workbook.SheetNames[0]; // Owners
    const sheetName2 = workbook.SheetNames[1]; // Tenants
    const sheetName3 = workbook.SheetNames[2]; // Parking

    // ✅ Convert to JSON & ignore header row
    const ownerSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName1], { header: "A" })
      .filter((_, i) => i > 0 && _["A"]);
    const tenantSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName2], { header: "A" })
      .filter((_, i) => i > 0 && _["A"]);
    const parkingSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName3], { header: "A" })
      .filter((_, i) => i > 0 && _["A"]);

    // ✅ Normalize and trim unit numbers
    const normalize = (v) => v?.toString()?.trim()?.toUpperCase();

    // ✅ Create sets for lookup
    const ownerUnits = new Set(ownerSheet.map((o) => normalize(o["A"])));
    const tenantUnits = new Set(tenantSheet.map((t) => normalize(t["A"])));
    const parkingUnits = new Set(parkingSheet.map((p) => normalize(p["A"])));

    // ✅ Find units present in Parking but missing in both Owner & Tenant
    const missingUnits = [];
    for (const unit of parkingUnits) {
      if (!ownerUnits.has(unit) && !tenantUnits.has(unit)) {
        missingUnits.push(unit);
      }
    }

    // ✅ Separate by block
    const separateByBlock = (units) => {
      const blockA = units.filter((u) => u?.startsWith("A-"));
      const blockB = units.filter((u) => u?.startsWith("B-"));
      return { blockA, blockB };
    };

    const { blockA, blockB } = separateByBlock(missingUnits);

    // ✅ Print report
    console.log("========== 🧾 MISSING UNIT REPORT ==========\n");
    console.log("Block A (missing in Owner/Tenant):", blockA);
    console.log("Block B (missing in Owner/Tenant):", blockB);
    console.log("\n✅ Total Missing Units:", missingUnits.length);
    console.log("===========================================\n");

    return { blockA, blockB };
  } catch (error) {
    console.error("❌ findMissingUnits error:", error);
    throw error;
  }
};

// Example usage:
// findMissingUnits("tax code from adelsoft").then(console.log).catch(console.error);

// upload payroll excel data

const payrollDataUpload = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
    const sheetName1 = workbook.SheetNames[0]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];

    for (const el of data) {
      const getEmployee = await employeeManagementModel.findOne({
        staff_name: el["A"],
      });
      const community_id = "68cd9480f3a0c6b017d0c898";
      const user_id = getEmployee ? getEmployee._id : null;
      const basic_salary = el["B"];
      const bank_name = el["J"];
      const account_no = el["I"];
      const epf_employer = el["C"];
      const epf_employee = el["F"];
      const social_security_policy_employer = el["D"];
      const social_security_policy_employee = el["G"];
      const eis_employer = el["E"];
      const eis_employee = el["H"];

      // record.push({
      //   community_id: community_id,
      //   user_id: user_id,
      //   basic_salary: basic_salary,
      //   bank_name: bank_name,
      //   account_no: account_no,
      //   epf_employer: epf_employer,
      //   epf_employee: epf_employee,
      //   social_security_policy_employer: social_security_policy_employer,
      //   social_security_policy_employee: social_security_policy_employee,
      //   eis_employer: eis_employer,
      //   eis_employee: eis_employee,
      // });

      await payrolDetailsModel.create({
        community_id: community_id,
        user_id: user_id,
        basic_salary: basic_salary,
        bank_name: bank_name,
        account_no: account_no,
        epf_employer: epf_employer,
        epf_employee: epf_employee,
        social_security_policy_employer: social_security_policy_employer,
        social_security_policy_employee: social_security_policy_employee,
        eis_employer: eis_employer,
        eis_employee: eis_employee,
      });
    }

    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};

// uplaod supplier data

const supplierUpload = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
    const sheetName1 = workbook.SheetNames[0]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];

    for (const el of data) {
      record.push({
        community_id: "68cd9480f3a0c6b017d0c898",
        vendor_code: el["A"] || "",
        company_name: el["B"] || "",
        contact_no: el["I"] || "",
        company_address: `${el["E"]},${el["F"]},${el["G"]},${el["H"]}` || "",
        group_no: el["C"] || "",
        payment_terms: el["D"] || "",
        supplier_brn: el["N"] || "",
        supplier_gst_no: el["O"] || "",
        bank_account_no: el["M"] || "",
      });
    }

    await securityManagementModel.insertMany(record);
    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};

// transaction code upload

const transactionCodeSupplierUploadData = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
    const sheetName1 = workbook.SheetNames[0]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];

    for (const el of data) {
      const tranxCode = el["A"];
      const tranxDesc = el["B"];
      const tranxType = el["C"];
      const projectCode = el["D"];
      const bankAc = el["E"];

      record.push({
        communityId: "68cd9480f3a0c6b017d0c898",
        transc_code: tranxCode || "",
        description: tranxDesc || "",
        transc_type: tranxType || "",
        project_code: projectCode || "",
        account_no: bankAc || "",
      });
    }

    await supplierTransactionCodeModel.insertMany(record);
    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};

const uploadOwnerExcelData = async (fileName) => {
  try {
    const readFilePath = path.join(__dirname, fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);

    const sheetName1 = workbook.SheetNames[0]; // Owners
    const sheetName3 = workbook.SheetNames[2]; // Parking

    const ownerSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName1], { header: "A" })
      .filter((_, i) => i > 0 && _["A"]);

    const parkingSheet = xlsx.utils
      .sheet_to_json(workbook.Sheets[sheetName3], { header: "A" })
      .filter((_, i) => i > 0 && _["A"]);

    const extractNumbers = (str) => {
      if (!str) return "";
      const digits = str.replace(/\D/g, "");
      return digits || "";
    };

    const removePrefix = (num) => {
      if (!num) return "";
      const str = num.toString();
      return str.startsWith("60") ? str.slice(2) : str;
    };

    const ownerRecords = [];

    // ============================
    // 🚀 INSERT OWNER AS RESIDENT
    // ============================
    for (const owner of ownerSheet) {
      const unitNo = owner["A"]?.trim();
      if (!unitNo) continue;

      const flatInfo = await flatManagementModel.findOne({ flat_no: unitNo });

      // Format mobile number
      let ownerMobile;
      if (typeof owner["S"] === "string") {
        ownerMobile =
          owner["S"].length > 0 ? extractNumbers(owner["S"]) : "6099999999";
      } else {
        ownerMobile = owner["S"];
      }

      const vehicleNumbers = [];
      const parkingLots = [];

      // Fetch parking info
      for (const p of parkingSheet) {
        if (p["A"]?.trim() === unitNo) {
          if (p["B"]) vehicleNumbers.push(p["B"]);
          if (p["C"]) parkingLots.push(p["C"]);
        }
      }

      // Insert owner as resident
      ownerRecords.push({
        community_id: new mongoose.Types.ObjectId("68cd9480f3a0c6b017d0c898"),
        resident_name: owner["D"] || "",
        password: "12345678",
        resident_contact_no: removePrefix(ownerMobile),
        country_code: "+60",
        flat_id: flatInfo?._id || null,
        user_type: new mongoose.Types.ObjectId("691bf0063a02802f7d938c8b"), // OWNER / RESIDENT
        house_type: new mongoose.Types.ObjectId("662bd479ce794e1eac8ef487"),
        user_type_name: "OWNER",
        is_active: true,
        owner_details: null,
        identification_number: owner["E"] || "-",
        tax_identification_number: owner["F"] || "",
        nationality: owner["Q"] || "",
        email: owner["V"] || "",
        additional_info: {
          property_no: owner["A"],
          build_up: owner["B"],
          share_unit: owner["C"],
          addr1: owner["M"] || "",
          addr2: owner["N"] || "",
          addr3: owner["O"] || "",
          addr4: owner["P"] || "",
          nationality: owner["Q"] || "",
          vehicle_no: vehicleNumbers,
          parking_lot: parkingLots,
        },
      });
    }

    // 🚀 Bulk Insert Owners
    if (ownerRecords.length > 0) {
      await userManagementModel.insertMany(ownerRecords);
      console.log(`✅ Inserted ${ownerRecords.length} owner records.`);
    }

    console.log("🎉 Owner upload completed successfully.");
    return "success";
  } catch (error) {
    console.error("❌ uploadUserExcelData error:", error);
    throw error;
  }
};

// upload bank account list

const bankAccountNumberUpload = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.xlsx`);
    const sheetName1 = workbook.SheetNames[1]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];

    for (const el of data) {
      const tranxCode = el["A"];
      const tranxDesc = el["B"];
      const tranxType = el["C"];
      const projectCode = el["D"];
      const bankAc = el["E"];
      const industryCode = el["F"];

      record.push({
        community_id: "68cd9480f3a0c6b017d0c898",
        acc_no: tranxCode || "",
        description: tranxDesc || "",
        type: tranxType || "",
        group: projectCode || "",
        budget_control: bankAc || "",
        industry_code: industryCode || "",
      });
    }

    await bankAccountNumberModel.insertMany(record);
    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};

// generate QR for door access system
const doorAccessQr = async (payload) => {
  try {
    const readFilePath = path.join(__dirname, payload.fileName);
    const workbook = xlsx.readFile(`${readFilePath}.csv`);
    const sheetName1 = workbook.SheetNames[0]; // use first sheet
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName1], {
      header: "A",
    });

    const record = [];
    for (const el of data) {
      const staffCode = el["A"];
      // const tranxDesc = el["B"];
      const cardNo = el["C"];
      // const projectCode = el["D"];
      // const bankAc = el["E"];
      // const industryCode = el["F"];

      const qr = await qrcodeGenerator1(JSON.stringify(cardNo));

      await employeeManagementModel.updateOne(
        { emp_code: staffCode },
        { $set: { door_access_qr: qr } }
      );

      // record.push({
      //   community_id: "68cd9480f3a0c6b017d0c898",
      //   acc_no: tranxCode || "",
      //   description: tranxDesc || "",
      //   type: tranxType || "",
      //   group: projectCode || "",
      //   budget_control: bankAc || "",
      //   industry_code: industryCode || "",
      // });
    }

    // await bankAccountNumberModel.insertMany(record);
    return "success";
  } catch (error) {
    console.error("Error in current asset:", error);
    throw error;
  }
};
module.exports = {
  doorAccessQr,
  bankAccountNumberUpload,
  uploadOwnerExcelData,
  uploadUserExcelData,
  securityUploadData,
  condoUploadData,
  pointTrackingUploadData,
  generateQrDoc,
  currentAssetUploadData,
  liabilityUploadData,
  transactionCodeUploadData,
  findMissingUnits,
  payrollDataUpload,
  supplierUpload,
  transactionCodeSupplierUploadData,
};
