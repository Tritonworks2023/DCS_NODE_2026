const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteUser = async (req, res, next) => {
  try {
    const data = await userManagementService.deleteUser(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteUser };
