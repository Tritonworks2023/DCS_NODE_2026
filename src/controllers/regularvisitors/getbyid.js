const { regularVisitorsService } = require("../../services/index");
const utils = require("../../utils/index");

const getRegularVisitor = async (req, res, next) => {
  try {
    const data = await regularVisitorsService.getRegularVisitor(req.params.id);
    if (!data) {
      throw new Error(utils.errorMsg.RECORD_NOT_FOUND);
    }
    return res.json({
      Status: "Success",
      Message: utils.successMsg.REGULAR_VISITOR_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getRegularVisitor };
