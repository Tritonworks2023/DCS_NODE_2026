const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const createPaySlip = async (req, res, next) => {
  try {
    const data = await hrService.createPaySlip(req.body);

    return res.json({
      Status: "Success",
      Message: "PaySlip Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createPaySlip };
