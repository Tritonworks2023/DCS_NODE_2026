const { communityTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const getCommunityType = async (req, res, next) => {
  try {
    const data = await communityTypeService.getCommunityType(req.params.id);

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
module.exports = { getCommunityType };
