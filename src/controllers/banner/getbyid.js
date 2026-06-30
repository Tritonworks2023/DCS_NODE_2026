const { bannerService } = require("../../services/index");
const utils = require("../../utils/index");

const getBanner = async (req, res, next) => {
  try {
    const data = await bannerService.getBanner(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BANNER_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getBanner };
