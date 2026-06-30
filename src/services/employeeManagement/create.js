const model = require("../../model/index");
const { errorMsg, encryptPassword, qrcodeGenerator } = require("../../utils");

// const createEmployee = async (payload) => {
//   const isExist = await model.employeeManagementModel.findOne({
//     phone_number: payload.phone_number,
//     country_code: payload.country_code,

//   });
//   if (isExist) throw new Error(errorMsg.NUMBER_ALREADY_EXIST);
//   payload.password = await encryptPassword(payload.password);
//   const data = await model.employeeManagementModel.create({ ...payload });
//   const obj = {
//     _id: data._id,
//   };
//   const qrCode = await qrcodeGenerator(JSON.stringify(obj));
//   await model.employeeManagementModel.findOneAndUpdate(
//     { _id: data._id },
//     { $set: { employee_qr_code: qrCode } }
//   );
//   return data;
// };

// const createEmployee = async (payload) => {
//   // 1. Check staff_type
//   const userTypeDoc = await model.userTypeModel.findById(payload.staff_type).lean();
//   console.log('userTypeDoc', userTypeDoc)
//   if (!userTypeDoc) throw new Error("Invalid staff_type.");

//   // 2. Uniqueness checks
//   if (userTypeDoc.user_type==="SERVICE PROVIDER") {

//     console.log('payload', 222)
//     // Unique for phone_number + community_id + created_by (if phone_number exists)
//     const filter = {
//       community_id: payload.community_id,
//       created_by: payload.created_by,
//     };
//     if (payload.phone_number) {
//       filter.phone_number = payload.phone_number;
//     }

//     const existingSP = await model.employeeManagementModel.findOne(filter).lean();

//     if (existingSP) {
//       throw new Error("SERVICE_PROVIDER_ALREADY_EXIST");
//     }

//     console.log('payload', 2222221111)
//   } else {
//     // For normal employees: Validate phone_number uniqueness
//     if (!payload.phone_number || payload.phone_number.trim() === "") {
//       throw new Error("PHONE_NUMBER_REQUIRED");
//     }

//     const normalFilter = { phone_number: payload.phone_number.trim() };
//     if (payload.country_code && payload.country_code.trim() !== "") {
//       normalFilter.country_code = payload.country_code.trim();
//     }

//     const isExist = await model.employeeManagementModel.findOne(normalFilter).lean();
//     if (isExist) {
//       throw new Error(errorMsg.NUMBER_ALREADY_EXIST);
//     }
//   }
// console.log('payload', 999999)

//   // 3. Encrypt password
//   payload.password = await encryptPassword(payload.password);
//   console.log('payload', payload)
//   // 4. Create employee
//   const data = await model.employeeManagementModel.create(payload);

//   // 5. Generate QR Code
//   const qrCode = await qrcodeGenerator(JSON.stringify({ _id: data._id }));
//   await model.employeeManagementModel.findByIdAndUpdate(
//     data._id,
//     { $set: { employee_qr_code: qrCode } },
//     { new: true }
//   );

//   return data;
// };

// const createEmployee = async (payload) => {
//   // 1. Check staff_type
//   const userTypeDoc = await model.userTypeModel.findById(payload.staff_type).lean();
//   if (!userTypeDoc) throw new Error("Invalid staff_type.");

//   // 2. Uniqueness checks
//   if (userTypeDoc.user_type === "SERVICE PROVIDER") {
//     const filter = {
//       community_id: payload.community_id,
//       created_by: payload.created_by,
//     };
//     if (payload.phone_number) {
//       filter.phone_number = payload.phone_number;
//     }

//     const existingSP = await model.employeeManagementModel.findOne(filter).lean();
//     if (existingSP) throw new Error("SERVICE_PROVIDER_ALREADY_EXIST");
//   } else {
//     if (!payload.phone_number || payload.phone_number.trim() === "") {
//       throw new Error("PHONE_NUMBER_REQUIRED");
//     }

//     const normalFilter = { phone_number: payload.phone_number.trim() };
//     if (payload.country_code && payload.country_code.trim() !== "") {
//       normalFilter.country_code = payload.country_code.trim();
//     }

//     const isExist = await model.employeeManagementModel.findOne(normalFilter).lean();
//     if (isExist) throw new Error(errorMsg.NUMBER_ALREADY_EXIST);
//   }

//   // 3. Generate emp_code
//   const lastEmployee = await model.employeeManagementModel
//     .findOne({}, { emp_code: 1 })
//     .sort({ createdAt: -1 })
//     .lean();

//   let nextNumber = 1;
//   if (lastEmployee && lastEmployee.emp_code) {
//     const lastNumber = parseInt(lastEmployee.emp_code.replace("SP", "")) || 0;
//     nextNumber = lastNumber + 1;
//   }
//   payload.emp_code = "SP" + nextNumber.toString().padStart(3, "0");

//   // 4. Encrypt password
//   payload.password = await encryptPassword(payload.password);

//   // 5. Create employee
//   const data = await model.employeeManagementModel.create(payload);

//   // 6. Generate QR Code
//   const qrCode = await qrcodeGenerator(JSON.stringify({ _id: data._id }));
//   await model.employeeManagementModel.findByIdAndUpdate(
//     data._id,
//     { $set: { employee_qr_code: qrCode } },
//     { new: true }
//   );

//   return data;
// };

const createEmployee = async (payload) => {
  // 1. Check staff_type
  const userTypeDoc = await model.userTypeModel
    .findById(payload.staff_type)
    .lean();
  if (!userTypeDoc) throw new Error("Invalid staff_type.");

  const userTypeName = userTypeDoc.user_type || "";
  const prefix = userTypeName.toUpperCase().replace(/\s+/g, "").substring(0, 3); // e.g., "SERVICE PROVIDER" -> "SER"

  // 2. Uniqueness checks
  if (userTypeName === "SERVICE PROVIDER") {
    const filter = {
      community_id: payload.community_id,
      created_by: payload.created_by,
    };
    if (payload.phone_number) {
      filter.phone_number = payload.phone_number;
    }

    const existingSP = await model.employeeManagementModel
      .findOne(filter)
      .lean();
    if (existingSP) throw new Error("SERVICE_PROVIDER_ALREADY_EXIST");
  } else {
    if (!payload.phone_number || payload.phone_number.trim() === "") {
      throw new Error("PHONE_NUMBER_REQUIRED");
    }

    const normalFilter = {
      phone_number: payload.phone_number.trim(),
      community_id: payload.community_id,
    };
    if (payload.country_code && payload.country_code.trim() !== "") {
      normalFilter.country_code = payload.country_code.trim();
    }

    const isExist = await model.employeeManagementModel
      .findOne(normalFilter)
      .lean();
    if (isExist) throw new Error(errorMsg.NUMBER_ALREADY_EXIST);
  }

  // 3. Generate emp_code with dynamic prefix
  const lastEmployee = await model.employeeManagementModel
    .findOne(
      {
        community_id: payload.community_id,
        emp_code: new RegExp("^" + prefix),
      },
      { emp_code: 1 }
    )
    .sort({ createdAt: -1 })
    .lean();

  let nextNumber = 1;
  if (lastEmployee && lastEmployee.emp_code) {
    const numberPart = parseInt(lastEmployee.emp_code.replace(prefix, "")) || 0;
    nextNumber = numberPart + 1;
  }
  payload.emp_code = prefix + nextNumber.toString().padStart(3, "0");

  // 4. Encrypt password
  payload.password = await encryptPassword(payload.password);

  // 5. Create employee
  const data = await model.employeeManagementModel.create(payload);

  // 6. Generate QR Code
  const qrCode = await qrcodeGenerator(JSON.stringify({ _id: data._id }));
  await model.employeeManagementModel.findByIdAndUpdate(
    data._id,
    { $set: { employee_qr_code: qrCode } },
    { new: true }
  );

  return data;
};

module.exports = { createEmployee };
