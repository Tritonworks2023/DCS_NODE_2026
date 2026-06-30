const { changeAddressFormSerivce } = require("../../services/index");
const utils = require("../../utils/index");

const deleteForm = async (req, res, next) => {
  try {
    const data = await changeAddressFormSerivce.deleteForm(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Form Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteForm };
