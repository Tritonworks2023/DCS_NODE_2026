const { budgeAccountsService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteBudgetAccounts = async (req, res, next) => {
  try {
    const data = await budgeAccountsService.deleteBudgetAccounts(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BUDGET_EXPENCE_ACCOUNT_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteBudgetAccounts };
