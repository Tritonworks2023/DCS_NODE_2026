const { taskCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const createTaskComment = async (req, res, next) => {
  try {
    const data = await taskCommentsService.createTaskComment(req.body);

    return res.json({
      Status: "Success",
      Message: "Task Comment Created Successfully",
      Data: {},
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { createTaskComment };
