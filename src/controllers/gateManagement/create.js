const { gateManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createGate = async (req, res, next) => {
  try {
    const data = await gateManagementService.createGate(req.body);

    if (data === "Gate Already Exist") {
      return res.json({
        Status: "Failed",
        Message: "Gate Already Exist",
        Data: {},
        Code: 200,
      });
    }

    return res.json({
      Status: "Success",
      Message: utils.successMsg.GATE_TYPE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createGate };
