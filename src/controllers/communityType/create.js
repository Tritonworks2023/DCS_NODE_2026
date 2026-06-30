const { communityTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const createCommunityType = async (req, res, next) => {
  try {
    const data = await communityTypeService.createCommunityType(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMUNITY_TYPE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createCommunityType };
