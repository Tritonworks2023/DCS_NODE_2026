const { flatManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createFlatManagement = async (req, res, next) => {
  try {
    const data = await flatManagementService.createFlatManagement(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FLAT_NO_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createFlatManagement };
