const { regularVisitorsService } = require("../../services/index");
const utils = require("../../utils/index");

const createRegularVisitor = async (req, res, next) => {
  try {
    const data = await regularVisitorsService.createRegularVisitor(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.REGULAR_VISITOR_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createRegularVisitor };
