const { noticeService } = require("../../services/index");
const utils = require("../../utils/index");

const updateNotice = async (req, res, next) => {
  try {
    const data = await noticeService.updateNotice(req.params.id, req.body);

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
module.exports = { updateNotice };
