const { homeMaintanenceService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteHomeMaintanence = async (req, res, next) => {
  try {
    const data = await homeMaintanenceService.deleteHomeMaintanence(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message:
        utils.successMsg.HOME_MAINTANENCE_CALCULATION_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteHomeMaintanence };
