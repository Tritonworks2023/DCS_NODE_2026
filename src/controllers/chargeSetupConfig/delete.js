const { chargeSetupservice } = require("../../services/index");
const utils = require("../../utils/index");

const deleteChargeSetup = async (req, res, next) => {
  try {
    const data = await chargeSetupservice.deleteChargeSetup(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Charge Setup Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteChargeSetup };
