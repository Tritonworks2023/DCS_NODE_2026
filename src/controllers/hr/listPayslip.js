const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const listPayslip = async (req, res, next) => {
  try {
    const data = await hrService.payslipList(req.query);

    return res.json({
      Status: "Success",
      Message: "PaySlip Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listPayslip };
