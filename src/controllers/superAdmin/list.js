const { superAdminService } = require("../../services/index");
const utils = require("../../utils/index");

const listSuperAdmin = async (req, res, next) => {
  try {
    const data = await superAdminService.listSuperAdmin(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SUPER_ADMIN_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listSuperAdmin };
