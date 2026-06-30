const { folderManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const createFolder = async (req, res, next) => {
  try {
    const data = await folderManagementService.createFolder(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FOLDER_CREATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createFolder };
