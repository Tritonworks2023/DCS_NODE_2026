const { roleService } = require("../../services/index");
const utils = require("../../utils/index");

const updateRole = async (req, res, next) => {
  try {
    const data = await roleService.updateRole(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ROLE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateRole };
