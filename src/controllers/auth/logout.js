const utils = require("../../utils/index");
const {
  employeeManagementModel,
  userMangemnetModel,
} = require("../../model/index");

const logout = async (req, res, next) => {
  try {
    const resetFbToken = await employeeManagementModel.findOneAndUpdate(
      { _id: req.body.userId },
      { $set: { fb_token: "" } },
      { new: true }
    );
    const resetUserFbToken = await userMangemnetModel.findOneAndUpdate(
      { _id: req.body.userId },
      { $set: { fb_token: "" } },
      { new: true }
    );
    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_LOGGED_OUT_SUCCESS,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};

module.exports = { logout };
