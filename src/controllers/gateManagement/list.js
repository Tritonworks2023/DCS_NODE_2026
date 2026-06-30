const { gateManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listCommunityGate = async (req, res, next) => {
  try {
    const data = await gateManagementService.listCommunityGate(req.query);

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
module.exports = { listCommunityGate };
