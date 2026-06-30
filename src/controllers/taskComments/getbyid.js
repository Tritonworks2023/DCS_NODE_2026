const { taskCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const getTaskComment = async (req, res, next) => {
  try {
    const data = await taskCommentsService.getTaskComment(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Task Comment Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { getTaskComment };
