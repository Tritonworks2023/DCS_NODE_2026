const { ebillingService } = require("../../services/index");
const utils = require("../../utils/index");

const getEbilling = async (req, res, next) => {
  try {
    const data = await ebillingService.getEbilling(req.params.id);

    return res.json({
      Status: "Success",
      Message: "E-Billing Fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getEbilling };
