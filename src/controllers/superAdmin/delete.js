const { superAdminService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteSuperAdmin = async (req, res, next) => {
  try {
    const data = await superAdminService.deleteSuperAdmin(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SUPER_ADMIN_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteSuperAdmin };
