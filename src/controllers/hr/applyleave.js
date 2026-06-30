const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const applyLeave = async (req, res, next) => {
  try {
    const data = await hrService.applyLeave(req.body);

    return res.json({
      Status: "Success",
      Message: "Leave Applied Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { applyLeave };
