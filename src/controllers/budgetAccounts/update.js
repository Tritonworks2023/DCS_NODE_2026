const { budgeAccountsService } = require("../../services/index");
const utils = require("../../utils/index");

const updateBudgetAccounts = async (req, res, next) => {
  try {
    const data = await budgeAccountsService.updateBudgetAccounts(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BUDGET_EXPENCE_ACCOUNT_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateBudgetAccounts };
