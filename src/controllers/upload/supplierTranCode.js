const utils = require("../../utils/index");

const bulkTransactionCodeSupplier = async (req, res, next) => {
  try {
    const data = await utils.transactionCodeSupplierUploadData(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FILE_UPLOADED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { bulkTransactionCodeSupplier };
