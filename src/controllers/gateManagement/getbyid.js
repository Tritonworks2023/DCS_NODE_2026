const { gateManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getGate = async (req, res, next) => {
  try {
    const data = await gateManagementService.getGate(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.GATE_TYPE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getGate };
