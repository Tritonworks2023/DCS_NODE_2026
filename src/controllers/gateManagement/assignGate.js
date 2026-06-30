const { gateManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const assignGate = async (req, res, next) => {
  try {
    const data = await gateManagementService.assignGate(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.GATE_ASSIGNED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { assignGate };
