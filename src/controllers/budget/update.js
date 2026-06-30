const { budgetService } = require("../../services/index");
const utils = require("../../utils/index");

const updateBudget = async (req, res, next) => {
  try {
    const data = await budgetService.updateBudget(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BUDGET_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateBudget };
