const { terminologyService } = require("../../services/index");
const utils = require("../../utils/index");

const updateTerminology = async (req, res, next) => {
  try {
    const data = await terminologyService.updateTerminology(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TERMINOLOGY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateTerminology };
