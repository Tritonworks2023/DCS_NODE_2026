const { regularVisitorsService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteRegularVisitors = async (req, res, next) => {
  try {
    const data = await regularVisitorsService.deleteRegularVisitors(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.REGULAR_VISITOR_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteRegularVisitors };
