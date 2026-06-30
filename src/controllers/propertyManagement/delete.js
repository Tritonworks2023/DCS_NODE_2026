const { propertyManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deletePropertyManagement = async (req, res, next) => {
  try {
    const data = await propertyManagementService.deletePropertyManagement(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.PROPERTY_MANAGEMENT_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deletePropertyManagement };
