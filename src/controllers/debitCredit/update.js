const { debitCreditService } = require("../../services/index");
const utils = require("../../utils/index");

const updateCD = async (req, res, next) => {
  try {
    const data = await debitCreditService.updateCD(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: "Data Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateCD };
