const { billService } = require("../../services/index");
const utils = require("../../utils/index");

const getBill = async (req, res, next) => {
  try {
    const data = await billService.getBill(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.BILL_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getBill };
