const { communityService } = require("../../services/index");
const utils = require("../../utils/index");

const listCommunity = async (req, res, next) => {
  try {
    const data = await communityService.listCommunity(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMUNITY_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listCommunity };
