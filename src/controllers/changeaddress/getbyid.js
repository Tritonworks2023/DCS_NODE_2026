const { changeAddressFormSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const getForm = async (req, res, next) => {
  try {
    const data = await changeAddressFormSerivce.getForm(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Form Retrived",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getForm };
