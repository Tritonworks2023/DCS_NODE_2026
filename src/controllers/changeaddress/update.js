const { changeAddressFormSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const updateSubmittedForm = async (req, res, next) => {
  try {
    const data = await changeAddressFormSerivce.updateSubmittedForm(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Updated Form",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateSubmittedForm };
