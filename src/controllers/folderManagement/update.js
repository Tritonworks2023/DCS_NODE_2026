const { folderManagementService } = require("../../services/index");
const utils = require("../../utils/index");

const updateFolder = async (req, res, next) => {
  try {
    const data = await folderManagementService.updateFolder(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FOLDER_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateFolder };
