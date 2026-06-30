const { taxSettingsService } = require("../../services/index");
const utils = require("../../utils/index");

const getTax = async (req, res, next) => {
  try {
    const data = await taxSettingsService.getTax(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TAX_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getTax };
