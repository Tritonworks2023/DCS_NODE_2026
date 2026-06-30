const { superAdminService } = require("../../services/index");
const utils = require("../../utils/index");

const updateSuperAdmin = async (req, res, next) => {
  try {
    const data = await superAdminService.updateSuperAdmin(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SUPER_ADMIN_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateSuperAdmin };
