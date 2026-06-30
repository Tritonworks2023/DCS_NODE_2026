const { terminologyService } = require("../../services/index");
const utils = require("../../utils/index");

const listTerminology = async (req, res, next) => {
  try {
    const data = await terminologyService.listTerminology(req.query);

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
module.exports = { listTerminology };
