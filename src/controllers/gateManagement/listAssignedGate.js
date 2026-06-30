const { gateManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listAssignedGate = async (req, res, next) => {
  try {
    const data = await gateManagementService.listAssignedGate(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ASSIGNED_GATE_LISTED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listAssignedGate };
