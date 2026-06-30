const { taxSettingsService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteTax = async (req, res, next) => {
  try {
    const data = await taxSettingsService.deleteTax(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TAX_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteTax };
