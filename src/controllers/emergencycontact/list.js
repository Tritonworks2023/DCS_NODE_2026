const { emergencyContactService } = require("../../services/index");
const utils = require("../../utils/index");

const listEmergencyContact = async (req, res, next) => {
  try {
    const data = await emergencyContactService.listEmergencyContact(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.EMERGENCY_CONTACT_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listEmergencyContact };
