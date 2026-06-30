const { gateManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateCommunityGate = async (req, res, next) => {
  try {
    const data = await gateManagementService.updateCommunityGate(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.GATE_TYPE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateCommunityGate };
