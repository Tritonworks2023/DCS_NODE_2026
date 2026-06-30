const { flatManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const getFlatManagement = async (req, res, next) => {
  try {
    const data = await flatManagementService.getFlatManagement(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FLAT_NO_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getFlatManagement };
