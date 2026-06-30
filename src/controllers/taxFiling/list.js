const { taxFilingService } = require("../../services/index");
const utils = require("../../utils/index");

const listTaxFiling = async (req, res, next) => {
  try {
    const data = await taxFilingService.listTaxFilings(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TAX_FILING_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listTaxFiling };
