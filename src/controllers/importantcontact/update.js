const { emergencyContactService } = require("../../services/index");
const utils = require("../../utils/index");

const updateEmergencyContact = async (req, res, next) => {
  try {
    const data = await emergencyContactService.updateEmergencyContact(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMERGENCY_CONTACT_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateEmergencyContact };
