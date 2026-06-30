const { vendorManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteVendor = async (req, res, next) => {
  try {
    const data = await vendorManagementService.deleteVendor(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.VENDOR_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteVendor };
