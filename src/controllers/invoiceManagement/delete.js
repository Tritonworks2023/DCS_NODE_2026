const { invoiceTemplateManagement } = require("../../services/index");
const utils = require("../../utils/index");

const deleteTemplate = async (req, res, next) => {
  try {
    const data = await invoiceTemplateManagement.deleteTemplate(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_TEMPLATE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteTemplate };
