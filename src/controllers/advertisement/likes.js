const { advertisementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateLike = async (req, res, next) => {
  try {
    const data = await advertisementService.updateLike(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AD_UPDATED_SUCCESSFULLY,
      Data: { total_likes: data.likes },
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateLike };
