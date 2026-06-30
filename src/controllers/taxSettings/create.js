const { taxSettingsService } = require("../../services/index");
const utils = require("../../utils/index");

const createTax = async (req, res, next) => {
  try {
    const data = await taxSettingsService.createTax(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TAX_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createTax };
