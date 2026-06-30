const { noticeService } = require("../../services/index");
const utils = require("../../utils/index");

const updateViewNotice = async (req, res, next) => {
  try {
    const data = await noticeService.updateViewNotice(req.params.id, req.body);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.NOTICE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateViewNotice };
