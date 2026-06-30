const { visitorTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const getVisitorType = async (req, res, next) => {
  try {
    const data = await visitorTypeService.getVisitorType(req.params.id);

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
module.exports = { getVisitorType };
