const { ebillingService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteEbilling = async (req, res, next) => {
  try {
    const data = await ebillingService.deleteEbilling(req.params.id);

    return res.json({
      Status: "Success",
      Message: "E-Billing Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteEbilling };
