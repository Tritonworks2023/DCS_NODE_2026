const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const getpayRollData = async (req, res, next) => {
  try {
    const data = await hrService.getpayRollData(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Payroll Data Fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getpayRollData };
