const { billService } = require("../../services/index");
const utils = require("../../utils/index");

const updateBill = async (req, res, next) => {
  try {
    const data = await billService.updateBill(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BILL_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateBill };
