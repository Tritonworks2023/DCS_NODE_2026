const { noticeService } = require("../../services/index");
const utils = require("../../utils/index");

const getNotice = async (req, res, next) => {
  try {
    const data = await noticeService.getNotice(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NOTICE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getNotice };
