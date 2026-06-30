const { visitorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listTimeExceededVisitors = async (req, res, next) => {
  try {
    const data = await visitorManagementService.listTimeExceededVisitors(
      req.query
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listTimeExceededVisitors };
