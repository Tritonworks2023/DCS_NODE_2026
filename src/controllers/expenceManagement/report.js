const { expenceManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createExpenceReport = async (req, res, next) => {
  try {
    const data = await expenceManagementService.createExpencePDF(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EXPENCE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createExpenceReport };
