const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const activitiesCount = async (req, res, next) => {
  try {
    const data = await userManagementService.getActvities(req.query);

    const obj = {
      recentBillCount: data.recentBills.length,
      recentAdsCount: data.recentAds.length,
      recentNoticeCount: data.recentNotices.length,
    };

    return res.json({
      Status: "Success",
      Message: utils.successMsg.USER_FETCHED_SUCCESSFULLY,
      Data: obj,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { activitiesCount };
