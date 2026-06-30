const { visitorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteVisitor = async (req, res, next) => {
  try {
    const data = await visitorManagementService.deleteVisitor(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteVisitor };
