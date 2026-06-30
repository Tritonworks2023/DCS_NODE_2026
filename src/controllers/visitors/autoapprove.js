const utils = require("../../utils/index");

const autoApproveStatus = async (req, res, next) => {
  try {
    return res.json({
      Status: "Success",
      Message: utils.successMsg.VISITOR_CREATED_SUCCESSFULLY,
      Data: { is_auto_approve: false },
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { autoApproveStatus };
