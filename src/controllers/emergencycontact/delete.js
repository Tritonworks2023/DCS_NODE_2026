const { emergencyContactService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteEmergencyContact = async (req, res, next) => {
  try {
    const data = await emergencyContactService.deleteEmergencyContact(
      req.params.id
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMERGENCY_CONTACT_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteEmergencyContact };
