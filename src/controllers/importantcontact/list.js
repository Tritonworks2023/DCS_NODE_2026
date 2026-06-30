const { importantcontact } = require("../../services/index");
const utils = require("../../utils/index");

const listEmergencyContact = async (req, res, next) => {
  try {
    const data = await importantcontact.listimportantContact(req.query);
    console.log("data2222", data);

    return res.json(data);
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listEmergencyContact };
