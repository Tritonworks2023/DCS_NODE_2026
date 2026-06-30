const { debitCreditService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteCD = async (req, res, next) => {
  try {
    const data = await debitCreditService.deleteCD(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Data Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteCD };
