const { superAdminService } = require("../../services/index");
const utils = require("../../utils/index");

const getSuperAdmin = async (req, res, next) => {
  try {
    const data = await superAdminService.getSuperAdmin(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.SUPER_ADMIN_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
    S;
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getSuperAdmin };
