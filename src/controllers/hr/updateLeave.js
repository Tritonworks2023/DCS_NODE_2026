const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const updateLeaveStatus = async (req, res, next) => {
  try {
    const data = await hrService.updateLeaveStatus(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: "LEAVE STATUS UPDATED SUCCESSFULLY",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateLeaveStatus };
