const { debitCreditService } = require("../../services/index");
const utils = require("../../utils/index");

const createCD = async (req, res, next) => {
  try {
    const data = await debitCreditService.createCD(req.body);

    return res.json({
      Status: "Success",
      Message: "Debit/Credit Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createCD };
