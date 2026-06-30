const { taxSettingsService } = require("../../services/index");
const utils = require("../../utils/index");

const updateTax = async (req, res, next) => {
  try {
    const data = await taxSettingsService.updateTax(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TAX_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateTax };
