const { importantcontact } = require("../../services/index");
const utils = require("../../utils/index");

const createEmergencyContact = async (req, res, next) => {
  try {
    const data = await importantcontact.createimportantContact(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.IMPORTANT_CONTACT_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createEmergencyContact };
