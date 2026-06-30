const { committeeService } = require("../../services/index");
const utils = require("../../utils/index");

const updateCommiteeMember = async (req, res, next) => {
  try {
    const data = await committeeService.updateCommiteeMember(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMITTEE_MEMBER_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateCommiteeMember };
