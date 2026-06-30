const { leaveBalanceService } = require("../../services/index");
const utils = require("../../utils/index");

const listLeaveBal = async (req, res, next) => {
  try {
    const data = await leaveBalanceService.listLeaveBal(req.query);

    return res.json({
      Status: "Success",
      Message: "Leave Balance Listed",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listLeaveBal };
