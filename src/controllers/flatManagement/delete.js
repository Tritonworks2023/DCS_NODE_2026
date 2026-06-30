const { flatManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteFlatManagement = async (req, res, next) => {
  try {
    const data = await flatManagementService.deleteFlatManagement(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FLAT_NO_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteFlatManagement };
