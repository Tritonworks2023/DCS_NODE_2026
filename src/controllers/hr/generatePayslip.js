const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const generatePaySlip = async (req, res, next) => {
  try {
    const data = await utils.generatePayslip(req.body);

    return res.json({
      Status: "Success",
      Message: "PaySlip Generated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { generatePaySlip };
