const { invoicePdfGenerate, successMsg } = require("../../utils/index");

const downloadInvoice = async (req, res, next) => {
  try {
    const data = await invoicePdfGenerate(req.body);

    return res.json({
      Status: "Success",
      Message: successMsg.INVOICE_GENERATED_SUCCESSFULLY,
      Data: { image: data },
      Code: 200,
    });
  } catch (error) {
    console.log(error);
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { downloadInvoice };
