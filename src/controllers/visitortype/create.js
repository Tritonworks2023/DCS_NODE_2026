const { visitorTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const createVisitorType = async (req, res, next) => {
  try {
    const data = await visitorTypeService.createVisitorType(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_TYPE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createVisitorType };
