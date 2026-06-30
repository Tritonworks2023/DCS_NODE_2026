const { taxFilingService } = require("../../services/index");
const utils = require("../../utils/index");

const updateTaxFiling = async (req, res, next) => {
  try {
    const data = await taxFilingService.updateTaxFiling(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TAX_FILING_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateTaxFiling };
