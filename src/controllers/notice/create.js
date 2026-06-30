const { noticeService } = require("../../services/index");
const utils = require("../../utils/index");

const createNotice = async (req, res, next) => {
  try {
    const data = await noticeService.createNotice(req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NOTICE_CREATED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createNotice };
