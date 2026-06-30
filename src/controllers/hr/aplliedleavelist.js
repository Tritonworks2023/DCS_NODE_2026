const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const appliedLeaveList = async (req, res, next) => {
  try {
    const data = await hrService.listAppliedLeave(req.query);

    return res.json({
      Status: "Success",
      Message: "Leave List Retrived Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { appliedLeaveList };
