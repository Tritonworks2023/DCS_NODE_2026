const { budgetService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteBudget = async (req, res, next) => {
  try {
    const data = await budgetService.deleteBudget(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BUDGET_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteBudget };
