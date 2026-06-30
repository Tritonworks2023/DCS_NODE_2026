const { invoiceTemplateManagement } = require("../../services/index");
const utils = require("../../utils/index");

const listTemplate = async (req, res, next) => {
  try {
    const data = await invoiceTemplateManagement.listTemplate(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.INVOICE_TEMPLATE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listTemplate };
