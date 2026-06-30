const { regularVisitorsService } = require("../../services/index");
const utils = require("../../utils/index");

const updateRegularVisitor = async (req, res, next) => {
  try {
    const data = await regularVisitorsService.updateRegularVisitor(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.REGULAR_VISITOR_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateRegularVisitor };
