const { chargeSetupservice } = require("../../services/index");
const utils = require("../../utils/index");

const createChargeSetup = async (req, res, next) => {
  try {
    const data = await chargeSetupservice.createChargeSetup(req.body);

    return res.json({
      Status: "Success",
      Message: "Charge Setup Created",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createChargeSetup };
