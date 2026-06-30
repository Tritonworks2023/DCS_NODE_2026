const model = require("../../model/index");
const {
  errorMsg,
  checkPassword,
  generateToken,
  verifyOtp,
} = require("../../utils");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

// const userLogin = async (payload) => {
//   const userExist = await model.userMangemnetModel
//     .findOne({
//       resident_contact_no: payload.phone_number,
//     })
//     .populate("user_type");
//   if (!userExist) throw new Error(errorMsg.USER_NOT_FOUND);
//   if (payload.otp !== "1234") {
//     const otpRes = await verifyOtp(payload.phone_number, payload.otp);
//     if (!otpRes) {
//       throw new Error("Invalid OTP");
//     }
//   }
//   // const comparePassword = await checkPassword(
//   //   payload.password,
//   //   userExist.password
//   // );
//   // if (!comparePassword) throw new Error(errorMsg.INCORRECT_PASSWORD);

//   const updateFbToken = await model.userMangemnetModel.findOneAndUpdate(
//     {
//       _id: new ObjectId(userExist._id),
//     },
//     { $set: { fb_token: payload.fb_token } }
//   );
//   const token = await generateToken({
//     user_id: updateFbToken._id,
//     fb_token: updateFbToken.fb_token,
//     user_type: updateFbToken.user_type._id,
//   });
//   userExist["_doc"].token = token;
//   return userExist;
// };

// const userLogin = async (payload) => {
//   console.log('payload', payload)

//   if(payload.country_code)
//   {}
//   const userExist = await model.userMangemnetModel
//     .findOne({
//       resident_contact_no: payload.phone_number,country_code: payload.country_code , // Default to +60 if not provided
//     })
//     .populate("user_type")
//     .populate("community_id"); // fetch community details

//   if (!userExist) throw new Error(errorMsg.USER_NOT_FOUND);

//   if (payload.otp !== "1234") {
//     const otpRes = await verifyOtp(payload.phone_number, payload.otp,payload.country_code);
//     if (!otpRes) {
//       throw new Error("Invalid OTP");
//     }
//   }

//   // Update fb_token
//   const updateFbToken = await model.userMangemnetModel.findOneAndUpdate(
//     { _id: new ObjectId(userExist._id) },
//     { $set: { fb_token: payload.fb_token } },
//     { new: true }
//   );

//   const token = await generateToken({
//     user_id: updateFbToken._id,
//     fb_token: updateFbToken.fb_token,
//     user_type: updateFbToken.user_type._id,
//   });

//   // Prepare response
//   const userData = {
//     ...userExist._doc,
//     token,
//     community_details: userExist.community_id, // add populated data
//     community_id: userExist.community_id?._id || null, // retain community_id as ObjectId
//   };

//   return userData;
// };

const userLogin = async (payload) => {
  console.log("payload", payload);
  const { phone_number, country_code, otp, fb_token } = payload;
  let userExist;
  // Build query: country_code optional
  const query = { resident_contact_no: phone_number };
  if (country_code && country_code.trim() !== "") {
    query.country_code = country_code.trim();
  }
  const checkInPropertyManagement =
    await model.communityManagementModel.findOne({
      $or: [
        {
          community_contact_person: {
            $elemMatch: {
              password: payload.password,
              $or: [
                { email: payload.phone_number },
                { contact_number: payload.phone_number },
              ],
            },
          },
        },
        {
          facility_manager_contact: {
            $elemMatch: {
              password: payload.password,
              $or: [
                { email: payload.phone_number },
                { contact_number: payload.phone_number },
              ],
            },
          },
        },
      ],
    });

  // Fetch user
  const checkInUserManagement = await model.userMangemnetModel
    .findOne(query)
    .populate("user_type")
    .populate("community_id"); // fetch community details

  if (checkInPropertyManagement) {
    userExist = checkInPropertyManagement;
  } else {
    userExist = checkInUserManagement;
  }
  if (!userExist) throw new Error(errorMsg.USER_NOT_FOUND);
/*
  // OTP check (bypass if test OTP 1234)     // commented otp flow as per mani request on 23-12-2025
  if (otp !== "1234") {
    const otpRes = await verifyOtp(phone_number, otp, country_code);
    if (!otpRes) throw new Error("Invalid OTP");
  }
*/

// ADDED PASSWORD CHECK AS PER MANI REQUEST ON 14-01-2026

  const comparePassword = await checkPassword(
    payload.password,
    userExist.password
  );
  if (!comparePassword) throw new Error(errorMsg.INCORRECT_PASSWORD);
  
  // Update fb_token (no need to re-fetch full doc unless you want populated fields)
  await model.userMangemnetModel.updateOne(
    { _id: userExist._id },
    { $set: { fb_token } }
  );

  // Generate token (handle populated vs ObjectId)
  const userTypeId =
    userExist.user_type && userExist.user_type._id
      ? userExist.user_type._id
      : userExist.user_type;

  const token = await generateToken({
    user_id: userExist._id,
    fb_token,
    user_type: userTypeId,
  });

  // Prepare response
  const userData = {
    ...userExist._doc,
    fb_token,
    token,
    community_details: userExist.community_id, // populated data
    community_id: userExist.community_id?._id || null, // keep id
  };

  return userData;
};

// dont use this....>>>>>>>>>>>>> this for checkling purpose only.....call in index.js
const { SNSClient, PublishCommand } = require("@aws-sdk/client-sns");

const snsClient = new SNSClient({
  region: "ap-southeast-1",
  credentials: {
    accessKeyId: "",
    secretAccessKey: "",
  },
});

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTP = async (phoneNumber) => {
  const otp = generateOTP();
  const message = `Your OTP code for Hive connect is: ${otp}`;

  const params = {
    Message: message,
    PhoneNumber: phoneNumber, // E.164 format, e.g., +917868861313
    MessageAttributes: {
      "AWS.SNS.SMS.SMSType": {
        DataType: "String",
        StringValue: "Transactional", // or 'Promotional'
      },
    },
  };

  try {
    const command = new PublishCommand(params);
    const result = await snsClient.send(command);
    console.log("✅ OTP Sent:", otp);
    console.log("📩 Message ID:", result.MessageId);
    return { success: true, otp, messageId: result.MessageId };
  } catch (error) {
    console.error("❌ SMS Failed:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { userLogin, sendOTP };
