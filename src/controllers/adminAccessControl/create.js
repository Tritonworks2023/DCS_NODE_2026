const { adminAccessControlService } = require("../../services/index");
const utils = require("../../utils/index");

const createAdminAccess = async (req, res, next) => {
  try {
    const data = await adminAccessControlService.createAdminAccess(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ACCESS_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createAdminAccess };
