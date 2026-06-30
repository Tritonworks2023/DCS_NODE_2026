const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const listPayrollData = async (req, res, next) => {
  try {
    const data = await hrService.listPayrollData(req.query);

    return res.json({
      Status: "Success",
      Message: "PayRoll Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listPayrollData };
