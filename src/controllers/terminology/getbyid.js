const { terminologyService } = require("../../services/index");
const utils = require("../../utils/index");

const getTerminology = async (req, res, next) => {
  try {
    const data = await terminologyService.terminologyById(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TERMINOLOGY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getTerminology };
