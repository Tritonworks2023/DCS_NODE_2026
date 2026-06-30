const { changeAddressFormSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const submitChangeAddress = async (req, res, next) => {
  try {
    const data = await changeAddressFormSerivce.submitChangeAddress(req.body);

    return res.json({
      Status: "Success",
      Message: "Form Submitted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { submitChangeAddress };
