const { homeMaintanenceService } = require("../../services/index");
const utils = require("../../utils/index");

const listHomeMaintanence = async (req, res, next) => {
  try {
    const data = await homeMaintanenceService.listHomeMaintanence(req.query);

    return res.json({
      Status: "Success",
      Message:
        utils.successMsg.HOME_MAINTANENCE_CALCULATION_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listHomeMaintanence };
