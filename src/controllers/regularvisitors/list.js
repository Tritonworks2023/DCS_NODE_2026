const { regularVisitorsService } = require("../../services/index");
const utils = require("../../utils/index");

const listregularVisitors = async (req, res, next) => {
  try {
    const data = await regularVisitorsService.listregularVisitors(req.query);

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
module.exports = { listregularVisitors };
