const { invoiceTemplateManagement } = require("../../services/index");
const utils = require("../../utils/index");

const createTemplate = async (req, res, next) => {
  try {
    const data = await invoiceTemplateManagement.createTemplate(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_TEMPLATE_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createTemplate };
