const { communityTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const updateCommunityType = async (req, res, next) => {
  try {
    const data = await communityTypeService.updateCommunityType(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMUNITY_TYPE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateCommunityType };
