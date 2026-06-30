const { folderManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listFolder = async (req, res, next) => {
  try {
    const data = await folderManagementService.listFolder(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FOLDER_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listFolder };
