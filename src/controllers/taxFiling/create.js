const { taxFilingService } = require("../../services/index");
const utils = require("../../utils/index");

const createTaxFiling = async (req, res, next) => {
  try {
    const data = await taxFilingService.createTaxFiling(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TAX_FILING_ADDED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createTaxFiling };
