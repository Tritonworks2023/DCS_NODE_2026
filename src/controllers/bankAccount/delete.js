const { bankAccountService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteBank = async (req, res, next) => {
  try {
    const data = await bankAccountService.deleteBank(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Bank Account Deleted",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteBank };
