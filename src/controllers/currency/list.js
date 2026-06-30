const { currencyService } = require("../../services/index");
const utils = require("../../utils/index");

const listCurrency = async (req, res, next) => {
  try {
    const data = await currencyService.listCurrency(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.DATA_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listCurrency };
