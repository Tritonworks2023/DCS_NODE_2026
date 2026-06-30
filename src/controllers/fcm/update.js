const { fmcService } = require("../../services/index");
const utils = require("../../utils/index");

const updateFmc = async (req, res, next) => {
  try {
    const data = await fmcService.updateFmc(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FCM_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateFmc };
