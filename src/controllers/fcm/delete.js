const { fmcService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteFmc = async (req, res, next) => {
  try {
    const data = await fmcService.deleteFmc(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FCM_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteFmc };
