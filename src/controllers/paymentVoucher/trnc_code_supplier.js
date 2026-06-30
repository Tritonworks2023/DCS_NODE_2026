const supplierTransactionCodeModel = require("../../model/supplier_transaction_code");

const listSupplierTransactionCode = async (req, res, next) => {
  try {
    const data = await supplierTransactionCodeModel.find({
      communityId: req.query.communityId,
    });

    return res.json({
      Status: "Success",
      Message: "Supplier Transaction fetched successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listSupplierTransactionCode };
