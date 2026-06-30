const { bannerService } = require("../../services/index");
const utils = require("../../utils/index");

const listBanner = async (req, res, next) => {
  try {
    const data = await bannerService.listBanner(req.query, req.loggedUser);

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
module.exports = { listBanner };
