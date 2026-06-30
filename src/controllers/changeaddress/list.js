const { changeAddressFormSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const listSubmittedForm = async (req, res, next) => {
  try {
    const data = await changeAddressFormSerivce.listSubmittedForm(req.query);

    return res.json({
      Status: "Success",
      Message: "Form Listed",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listSubmittedForm };
