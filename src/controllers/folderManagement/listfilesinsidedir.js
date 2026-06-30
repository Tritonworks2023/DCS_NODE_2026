const { folderManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const listFilesInsideFolder = async (req, res, next) => {
  try {
    const data = await folderManagementService.listFilesInsideFolder(
      req.query.path
    );
    const urls = [];
    for (const iterator of data) {
      urls.push(`${req.query.path.split("userfolder")[1]}/${iterator}`);
    }
    return res.json({
      Status: "Success",
      Message: utils.successMsg.FOLDER_FETCHED_SUCCESSFULLY,
      Data: urls,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listFilesInsideFolder };
