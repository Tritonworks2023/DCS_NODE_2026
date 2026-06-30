const { budgetService } = require("../../services/index");
const utils = require("../../utils/index");

const getBudget = async (req, res, next) => {
  try {
    const data = await budgetService.getBudget(req.params.id);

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
module.exports = { getBudget };
