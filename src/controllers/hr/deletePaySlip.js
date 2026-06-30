const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const deletePayslip = async (req, res, next) => {
  try {
    const data = await hrService.deletePayslip(req.params.id);

    return res.json({
      Status: "Success",
      Message: "PaySlip Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deletePayslip };
