const { bankAccountService } = require("../../services/index");
const utils = require("../../utils/index");

const listBankAccount = async (req, res, next) => {
  try {
    const data = await bankAccountService.listBankAccount(
      req.query,
      req.loggedUser
    );

    return res.json({
      Status: "Success",
      Message: "Bank Account Fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listBankAccount };
