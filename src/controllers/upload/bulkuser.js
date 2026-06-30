const utils = require("../../utils/index");

const bulkUserUpload = async (req, res, next) => {
  try {
    const data = await utils.uploadUserExcelData(req.body.fileName);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FILE_UPLOADED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { bulkUserUpload };
