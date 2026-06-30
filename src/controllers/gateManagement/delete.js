const { gateManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteGate = async (req, res, next) => {
  try {
    const data = await gateManagementService.deleteGate(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.GATE_TYPE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteGate };
