const { propertyManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getPropertyManagement = async (req, res, next) => {
  try {
    const data = await propertyManagementService.getPropertyManagement(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PROPERTY_MANAGEMENT_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getPropertyManagement };
