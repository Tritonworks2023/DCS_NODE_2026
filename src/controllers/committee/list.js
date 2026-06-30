const { committeeService } = require("../../services/index");
const utils = require("../../utils/index");

const listCommitteeMembers = async (req, res, next) => {
  try {
    const data = await committeeService.listCommitteeMembers(req.query);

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
module.exports = { listCommitteeMembers };
