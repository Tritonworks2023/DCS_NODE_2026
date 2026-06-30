const { advertisementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteAd = async (req, res, next) => {
  try {
    const data = await advertisementService.deleteAd(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.AD_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteAd };
