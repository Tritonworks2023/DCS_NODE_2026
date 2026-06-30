const { expenceManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getExpence = async (req, res, next) => {
  try {
    const data = await expenceManagementService.getExpence(req.params.id);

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
module.exports = { getExpence };
