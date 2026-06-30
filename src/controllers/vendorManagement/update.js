const { vendorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updatevendor = async (req, res, next) => {
  try {
    const data = await vendorManagementService.updatevendor(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VENDOR_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatevendor };
