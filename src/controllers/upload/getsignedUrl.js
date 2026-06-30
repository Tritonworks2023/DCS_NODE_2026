const { generateSignedGetUrl } = require("../../helper");
const utils = require("../../utils/index");

const getsignedUrl = async (req, res, next) => {
  try {
    // const data = await uploadService.getsignedUrl(req.files, req.body);
    const data = await generateSignedGetUrl(req.body.key);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.DATA_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getsignedUrl };
