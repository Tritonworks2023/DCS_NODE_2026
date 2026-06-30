const { ebillingService } = require("../../services/index");
const utils = require("../../utils/index");

const updateEbilling = async (req, res, next) => {
  try {
    const data = await ebillingService.updateEbilling(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: "E-Billing Updated",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateEbilling };
