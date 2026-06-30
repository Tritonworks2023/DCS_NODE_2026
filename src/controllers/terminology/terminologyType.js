const { terminologyService } = require("../../services/index");
const utils = require("../../utils/index");

const listTerminologyType = async (req, res, next) => {
  try {
    const data = await terminologyService.listTerminologyType(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.TERMINOLOGY_FETCHED_SUCCESSFULLY,
      Data: data[0]?.terminology_list || [],
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listTerminologyType };
