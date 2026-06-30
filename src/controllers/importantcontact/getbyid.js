const { importantcontact } = require("../../services/index");
const utils = require("../../utils/index");

const getEmergencyContact = async (req, res, next) => {
  try {
    const data = await importantcontact.listimportantContact(req.params);
    console.log("data", data);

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
module.exports = { getEmergencyContact };
