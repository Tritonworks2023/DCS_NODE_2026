const { notificationService } = require("../../services/index");
const utils = require("../../utils/index");

const getNotification = async (req, res, next) => {
  try {
    const data = await notificationService.getNotification(req.params.id);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LANGUAGE_FETCHED_SUCCESSFULLY,
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getNotification };
