const otpModel = require("../model/otpModel");

const verifyOtp = async (phone, otp,code) => {
  try {
    const isExist = await otpModel.findOne({
      phoneNumber: phone,
      country_code:  code,// Default to +60 if not provided
      otp: otp,
    });
    return isExist;
  } catch (err) {
    console.log(err);
  }
};

module.exports = { verifyOtp };
