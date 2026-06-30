const { superAdminService } = require("../../services/index");
const utils = require("../../utils/index");

const createSuperAdmin = async (req, res, next) => {
  try {
    const data = await superAdminService.createSuperAdmin(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SUPER_ADMIN_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createSuperAdmin };
