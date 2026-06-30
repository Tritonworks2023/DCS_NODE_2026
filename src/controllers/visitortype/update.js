const { visitorTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const updateVisitortype = async (req, res, next) => {
  try {
    const data = await visitorTypeService.updateVisitortype(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_TYPE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateVisitortype };
