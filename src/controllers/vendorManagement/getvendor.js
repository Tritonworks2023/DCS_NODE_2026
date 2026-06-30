const { vendorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getVendor = async (req, res, next) => {
  try {
    const data = await vendorManagementService.vendorById(req.params.id);

    if (!data) {
      throw new Error(utils.errorMsg.RECORD_NOT_FOUND);
    }
    return res.json({
      Status: "Success",
      Message: utils.successMsg.VENDOR_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getVendor };
