const { expenceManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createExpence = async (req, res, next) => {
  try {
    const data = await expenceManagementService.createExpence(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EXPENCE_ADDED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createExpence };
