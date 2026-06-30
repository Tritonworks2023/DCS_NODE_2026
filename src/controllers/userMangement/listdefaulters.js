const { userManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listDefaulters = async (req, res, next) => {
  try {
    const data = await userManagementService.listDefaulters(req.query);

    return res.json({
      Status: "Success",
      Message: "Defaulter List Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listDefaulters };
