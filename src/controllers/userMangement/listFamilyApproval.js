const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listFamilyForApproval = async (req, res, next) => {
  try {
    const data = await userManagementService.listFamilyForApproval(req.query);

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
module.exports = { listFamilyForApproval };
