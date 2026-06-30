const { budgeAccountsService } = require("../../services/index");
const utils = require("../../utils/index");

const getBudgetAccount = async (req, res, next) => {
  try {
    const data = await budgeAccountsService.getBudgetAccount(req.params.id);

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
module.exports = { getBudgetAccount };
