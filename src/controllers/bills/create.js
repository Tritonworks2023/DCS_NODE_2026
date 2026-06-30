const { billService } = require("../../services/index");
const utils = require("../../utils/index");

const createBill = async (req, res, next) => {
  try {
    const data = await billService.createBill(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BILL_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createBill };
