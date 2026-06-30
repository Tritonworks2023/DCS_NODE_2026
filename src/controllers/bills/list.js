const { billService } = require("../../services/index");
const utils = require("../../utils/index");

const listBill = async (req, res, next) => {
  try {
    const data = await billService.listBill(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BILL_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listBill };
