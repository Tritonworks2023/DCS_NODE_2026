const { visitorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateVisitor = async (req, res, next) => {
  try {
    const data = await visitorManagementService.updateVisitor(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateVisitor };
