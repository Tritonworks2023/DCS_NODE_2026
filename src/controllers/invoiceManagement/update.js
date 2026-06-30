const { invoiceTemplateManagement } = require("../../services/index");
const utils = require("../../utils/index");

const updateTemplate = async (req, res, next) => {
  try {
    const data = await invoiceTemplateManagement.updateTemplate(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_TEMPLATE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateTemplate };
