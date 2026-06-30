const { roleService } = require("../../services/index");
const utils = require("../../utils/index");

const getRole = async (req, res, next) => {
  try {
    const data = await roleService.roleById(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ROLE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getRole };
