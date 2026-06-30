const { chargeSetupservice } = require("../../services/index");
const utils = require("../../utils/index");

const updateChargeSetup = async (req, res, next) => {
  try {
    const data = await chargeSetupservice.updateChargeSetup(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Charge Setup Updated",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateChargeSetup };
