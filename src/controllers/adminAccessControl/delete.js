const { adminAccessControlService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAdminAccess = async (req, res, next) => {
  try {
    const data = await adminAccessControlService.deleteAdminAccess(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ACCESS_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAdminAccess };
