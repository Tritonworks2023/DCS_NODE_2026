const { expenceManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteExpence = async (req, res, next) => {
  try {
    const data = await expenceManagementService.deleteExpence(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EXPENCE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteExpence };
