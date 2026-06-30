const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const createPayrollDetails = async (req, res, next) => {
  try {
    const data = await hrService.createPayroll(req.body);

    return res.json({
      Status: "Success",
      Message: "PayRoll Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createPayrollDetails };
