const { notificationService } = require("../../services/index");
const utils = require("../../utils/index");

const updateNotification = async (req, res, next) => {
  try {
    const data = await notificationService.updateNotification(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: utils.successMsg.LANGUAGE_UPDATED_SUCCESSFULLY,
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateNotification };
