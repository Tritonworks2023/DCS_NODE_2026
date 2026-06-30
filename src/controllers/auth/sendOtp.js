const { authService } = require("../../services/index");
const utils = require("../../utils/index");

const sendotp = async (req, res, next) => {
  try {
    console.log("req.body", req.body);
    if (req.body.is_password_check) {
      data = await authService.checkPasswordExist(
        req.body.phone,
        req.body.country_code
      );
    } else {
      data = await authService.createOtp(req.body.phone, req.body.country_code);
    }

    return res.json({
      Status: "Success",
      Message: "OTP Generated Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { sendotp };
