const { generateUploadUrl } = require("../../helper");
const { uploadService } = require("../../services/index");
const utils = require("../../utils/index");

const fileUpload = async (req, res, next) => {
  try {
    const data = await uploadService.fileUpload(req.files, req.body);
    // const data = await generateUploadUrl(req.files, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.FILE_UPLOADED_SUCCESSFULLY,
      // Data: [data.publicUrl],
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { fileUpload };
