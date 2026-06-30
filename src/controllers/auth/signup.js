const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const signUp = async (req, res, next) => {
  try {
    const data = await userManagementService.createUser(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_SIGNEDUP_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { signUp };
