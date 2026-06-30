const { fmcService } = require("../../services/index");
const utils = require("../../utils/index");

const listFmc = async (req, res, next) => {
  try {
    const data = await fmcService.listFmc(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FCM_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listFmc };
