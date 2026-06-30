const { communityService } = require("../../services/index");
const utils = require("../../utils/index");

const updateCommunity = async (req, res, next) => {
  try {
    const data = await communityService.updateCommunity(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.COMMUNITY_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateCommunity };
