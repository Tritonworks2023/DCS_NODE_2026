const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const updatePayslip = async (req, res, next) => {
  try {
    const data = await hrService.updatePayslip(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: "PaySlip Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updatePayslip };
