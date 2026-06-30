const { leaveBalanceService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteLeaveBal = async (req, res, next) => {
  try {
    const data = await leaveBalanceService.deleteLeaveBal(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Leave Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteLeaveBal };
