const { authService } = require("../../services/index");
const utils = require("../../utils/index");

const switchEmployeeLogin = async (req, res, next) => {
  try {
    const data = await authService.switchEmployeeLogin(req.body);

    const token = await utils.generateToken({
      staff_type: data.staff_type,
      user_id: data._id,
      fb_token: data.fb_token,
    });

    data["_doc"].token = token;

    delete data["_doc"].password;

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_LOGIN_SUCCESS,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { switchEmployeeLogin };
