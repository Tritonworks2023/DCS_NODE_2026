const { committeeService } = require("../../services/index");
const utils = require("../../utils/index");

const getCommitteeMember = async (req, res, next) => {
  try {
    const data = await committeeService.getCommitteeMember(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMITTEE_MEMBER_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getCommitteeMember };
