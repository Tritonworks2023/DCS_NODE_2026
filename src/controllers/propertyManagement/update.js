const { propertyManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updatePropertyManagement = async (req, res, next) => {
  try {
    const data = await propertyManagementService.updatePropertyManagement(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PROPERTY_MANAGEMENT_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatePropertyManagement };
