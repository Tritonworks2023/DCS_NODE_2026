const { budgeAccountsService } = require("../../services/index");
const utils = require("../../utils/index");

const listBudgetAccounts = async (req, res, next) => {
  try {
    const data = await budgeAccountsService.listBudgetAccounts(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BUDGET_EXPENCE_ACCOUNT_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listBudgetAccounts };
