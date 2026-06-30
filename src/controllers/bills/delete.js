const { billService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteBill = async (req, res, next) => {
  try {
    const data = await billService.deleteBill(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BILL_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteBill };
