const { propertyManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listPropertyManagement = async (req, res, next) => {
  try {
    const data = await propertyManagementService.listPropertyManagement(
      req.query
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
module.exports = { listPropertyManagement };
