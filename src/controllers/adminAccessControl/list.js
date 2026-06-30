const { adminAccessControlService } = require("../../services/index");
const utils = require("../../utils/index");

const listAdminAccess = async (req, res, next) => {
  try {
    const data = await adminAccessControlService.listAdminAccess(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ACCESS_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listAdminAccess };
