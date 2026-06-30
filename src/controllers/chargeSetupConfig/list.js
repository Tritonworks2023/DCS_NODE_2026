const { chargeSetupservice } = require("../../services/index");
const utils = require("../../utils/index");

const listChargeSetup = async (req, res, next) => {
  try {
    const data = await chargeSetupservice.listChargeSetup(req.query);

    return res.json({
      Status: "Success",
      Message: "Charge Setup Fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listChargeSetup };
