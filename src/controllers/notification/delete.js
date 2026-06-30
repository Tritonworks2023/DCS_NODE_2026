const { notificationService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteNotify = async (req, res, next) => {
  try {
    const data = await notificationService.deleteNotification(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LANGUAGE_DELETED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteNotify };
