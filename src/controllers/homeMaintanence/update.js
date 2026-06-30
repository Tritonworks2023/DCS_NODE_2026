const { homeMaintanenceService } = require("../../services/index");
const utils = require("../../utils/index");

const updateHomeMaintanence = async (req, res, next) => {
  try {
    const data = await homeMaintanenceService.updateHomeMaintanence(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message:
        utils.successMsg.HOME_MAINTANENCE_CALCULATION_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateHomeMaintanence };
