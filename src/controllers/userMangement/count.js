const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const countData = async (req, res, next) => {
  try {
    const data = await userManagementService.countData(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.DATA_RETRIVED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { countData };
