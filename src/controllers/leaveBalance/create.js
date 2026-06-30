const { leaveBalanceService } = require("../../services/index");
const utils = require("../../utils/index");

const createLeaveBal = async (req, res, next) => {
  try {
    const data = await leaveBalanceService.createLeaveBal(req.body);

    return res.json({
      Status: "Success",
      Message: "Leave Balance Created",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createLeaveBal };
