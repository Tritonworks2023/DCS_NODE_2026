const { expenceManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateExpence = async (req, res, next) => {
  try {
    const data = await expenceManagementService.updateExpence(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EXPENCE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateExpence };
