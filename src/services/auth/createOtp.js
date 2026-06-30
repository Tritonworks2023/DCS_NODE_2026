const { sendOtp } = require("../../utils/sendOtp");
const model = require("../../model/index");
const { otpWhatsappMessage } = require("../../helper/whatsapp");
const utils = require("../../utils/index");

const createOtp = async (phone, code) => {
  try {
    const randomNum = await sendOtp(phone, code);
    const userInfo = await model.userMangemnetModel.findOne({
      resident_contact_no: phone,
    });
    await otpWhatsappMessage(phone, code, randomNum, userInfo);
    return randomNum;
  } catch (err) {
    console.log(err);
  }
};

const checkPasswordExist = async (phone, code) => {
  const userExist = await model.userMangemnetModel.findOne({
    resident_contact_no: phone,
    // password: { $exists: true, $ne: "" },
  });
  if (!userExist) {
    throw new Error(utils.errorMsg.USER_NOT_FOUND);
  }
  const userInfo = await model.userMangemnetModel.findOne({
    resident_contact_no: phone,
    password: { $exists: true, $ne: "" },
  });
  console.log("userInfo========================", userInfo);
  if (!userInfo) {
    throw new Error(utils.errorMsg.INCORRECT_PASSWORD);
  }
};

module.exports = { createOtp, checkPasswordExist };
