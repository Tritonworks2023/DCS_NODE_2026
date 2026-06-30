const { budgetService } = require("../../services/index");
const utils = require("../../utils/index");

const listBudget = async (req, res, next) => {
  try {
    const data = await budgetService.listBudget(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BUDGET_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listBudget };
