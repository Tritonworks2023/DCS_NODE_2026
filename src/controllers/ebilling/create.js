const { ebillingService } = require("../../services/index");
const utils = require("../../utils/index");

const createEbilling = async (req, res, next) => {
  try {
    const data = await ebillingService.createEbilling(req.body);

    return res.json({
      Status: "Success",
      Message: "E-Billing created",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createEbilling };
