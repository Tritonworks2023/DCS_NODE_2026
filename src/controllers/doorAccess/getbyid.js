const { nuveqService } = require("../../helper/index");
const utils = require("../../utils/index");

const getUserForDoorAccess = async (req, res, next) => {
  try {
    const data = await nuveqService.getUser(req.params.id);
    let qrCode = "";
    if (!data) {
      return res.json({
        Status: "Success",
        Message:
          "New Door Access System installation is in progress. Once it is completed, you can use this option to unlock the doors.",
        Data: {},
        Code: 200,
      });
    }
    for (const element of data.data.cards) {
      if (!element.isBLE && element.enabled) {
        qrCode = await utils.qrcodeGenerator1(JSON.stringify(element.number));
      }
    }
    const obj = { qrCode: qrCode, nfc: "" };
    return res.json({
      Status: "Success",
      Message: "User Fetched Successfully",
      Data: obj,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getUserForDoorAccess };
