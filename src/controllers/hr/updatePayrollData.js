const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const updatePayrollData = async (req, res, next) => {
  try {
    const data = await hrService.updatePayrollData(req.params.id,req.body);

    return res.json({
      Status: "Success",
      Message: "Payroll Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatePayrollData };
