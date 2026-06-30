const { bankAccountService } = require("../../services/index");
const utils = require("../../utils/index");

const updateBankAccount = async (req, res, next) => {
  try {
    const data = await bankAccountService.updateBankAccount(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Bank Account Updated",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateBankAccount };
