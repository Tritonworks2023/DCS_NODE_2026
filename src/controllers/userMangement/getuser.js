const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getUser = async (req, res, next) => {
  try {
    console.log("getUser", req.params.id);
    const data = await userManagementService.userById(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getUser };
