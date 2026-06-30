const { hrService } = require("../../services/index");
const utils = require("../../utils/index");

const deletePayRollData = async (req, res, next) => {
  try {
    const data = await hrService.deletePayRollData(req.params.id);

    return res.json({
      Status: "Success",
      Message: "PayRoll Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deletePayRollData };
