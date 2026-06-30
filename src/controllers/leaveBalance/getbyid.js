const { leaveBalanceService } = require("../../services/index");
const utils = require("../../utils/index");

const getLeaveBal = async (req, res, next) => {
  try {
    const data = await leaveBalanceService.getLeaveBal(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LANGUAGE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getLeaveBal };
