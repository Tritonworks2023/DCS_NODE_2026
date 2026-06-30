const { taskCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const deleteTaskComment = async (req, res, next) => {
  try {
    const data = await taskCommentsService.deleteTaskComment(req.params.id);

    return res.json({
      Status: "Success",
      Message: "Task Comment Deleted Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { deleteTaskComment };
