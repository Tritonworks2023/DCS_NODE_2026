const { propertyManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createPropertyManagement = async (req, res, next) => {
  try {
    const data = await propertyManagementService.createPropertyManagement(
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PROPERTY_MANAGEMENT_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createPropertyManagement };
