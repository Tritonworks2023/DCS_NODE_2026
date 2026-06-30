const { budgeAccountsService } = require("../../services/index");
const utils = require("../../utils/index");

const createBudgetAccounts = async (req, res, next) => {
  try {
    const data = await budgeAccountsService.createBudgetAccounts(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BUDGET_EXPENCE_ACCOUNT_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createBudgetAccounts };
