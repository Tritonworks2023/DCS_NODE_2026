const { folderManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteFolder = async (req, res, next) => {
  try {
    const data = await folderManagementService.deleteFolder(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FOLDER_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteFolder };
