const { visitorTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteVisitorType = async (req, res, next) => {
  try {
    const data = await visitorTypeService.deleteVisitorType(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_TYPE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteVisitorType };
