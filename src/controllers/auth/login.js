const { authService } = require("../../services/index");
const utils = require("../../utils/index");

const userLogin = async (req, res, next) => {
  try {
    const data = await authService.userLogin(req.body);

    // delete data.password;   sent pasword in response as per mani request on 23-12-2025

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_LOGIN_SUCCESS,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log('error', error)
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { userLogin };
