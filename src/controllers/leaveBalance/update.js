const { leaveBalanceService } = require("../../services/index");
const utils = require("../../utils/index");

const updateLeaveBal = async (req, res, next) => {
  try {
    const data = await leaveBalanceService.updateLeaveBal(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Updated Leave Balance",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateLeaveBal };
