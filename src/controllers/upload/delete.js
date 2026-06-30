const { uploadService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteUploadedFile = async (req, res, next) => {
  try {
    const data = await uploadService.deleteFile(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FILE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteUploadedFile };
