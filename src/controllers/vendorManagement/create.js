const { vendorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createVendor = async (req, res, next) => {
  try {
    const data = await vendorManagementService.createVendor(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VENDOR_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createVendor };
