const { bankAccountService } = require("../../services/index");
const utils = require("../../utils/index");

const createBank = async (req, res, next) => {
  try {
    const data = await bankAccountService.createBank(req.body);

    return res.json({
      Status: "Success",
      Message: "Bank Account Created",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createBank };
