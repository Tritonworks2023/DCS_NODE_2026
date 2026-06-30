const { roleService } = require("../../services/index");
const utils = require("../../utils/index");

const createRole = async (req, res, next) => {
  try {
    const data = await roleService.createRole(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ROLE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createRole };
