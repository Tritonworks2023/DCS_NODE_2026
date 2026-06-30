const { communityTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const listCommunityType = async (req, res, next) => {
  try {
    const data = await communityTypeService.listCommunityType(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMUNITY_TYPE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listCommunityType };
