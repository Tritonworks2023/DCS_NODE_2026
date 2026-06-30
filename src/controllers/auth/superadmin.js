const { authService } = require("../../services/index");
const utils = require("../../utils/index");

const superAdminLogin = async (req, res, next) => {
  try {
    const data = await authService.superAdminLogin(req.body);

    const token = await utils.generateToken({
      staff_type: data.staff_type,
      user_id: data._id,
      fb_token: data.fb_token,
    });

    data["_doc"].token = token;

    delete data["_doc"].password;

   // data["_doc"].community_id = "6643087461209321806754ef";

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_LOGIN_SUCCESS,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log("Error in superAdminLogin controller", error);
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { superAdminLogin };
