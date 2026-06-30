const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const appliedPermissionList = async (req, res, next) => {
  try {
    const data = await hrService.listAppliedPermission(req.query);

    return res.json({
      Status: "Success",
      Message: "Permission List Retrived Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { appliedPermissionList };
