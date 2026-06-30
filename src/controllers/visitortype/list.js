const { visitorTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const listVisitorType = async (req, res, next) => {
  try {
    const data = await visitorTypeService.listVisitorType(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_TYPE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listVisitorType };
