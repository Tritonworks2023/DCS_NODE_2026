const { communityTypeService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteCommunityType = async (req, res, next) => {
  try {
    const data = await communityTypeService.deleteCommunityType(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMUNITY_TYPE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteCommunityType };
