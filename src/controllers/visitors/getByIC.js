const { visitorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getVisitorByIC = async (req, res, next) => {
  try {
    const data = await visitorManagementService.getVisitorByIC(req.query);

    if (!data) throw new Error(utils.errorMsg.RECORD_NOT_FOUND);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getVisitorByIC };
