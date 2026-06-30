const { adminAccessControlService } = require("../../services/index");
const utils = require("../../utils/index");

const updateAdminAccess = async (req, res, next) => {
  try {
    const data = await adminAccessControlService.updateAdminAccess(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ACCESS_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateAdminAccess };
