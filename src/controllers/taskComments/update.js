const { taskCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const updateTaskComment = async (req, res, next) => {
  try {
    const data = await taskCommentsService.updateTaskComment(
      req.params.id,
      req.body
    );

    return res.json({
      Status: "Success",
      Message: "Task Comment Updated Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { updateTaskComment };
