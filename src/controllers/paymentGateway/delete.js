const { roleService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteRole = async (req, res, next) => {
  try {
    const data = await roleService.deleteRole(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ROLE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteRole };
