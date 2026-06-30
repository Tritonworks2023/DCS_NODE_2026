const { taskCommentsService } = require("../../services/index");
const utils = require("../../utils/index");

const listTaskComments = async (req, res, next) => {
  try {
    const data = await taskCommentsService.listTaskComments(req.query);

    return res.json({
      Status: "Success",
      Message: "Task Comments Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listTaskComments };
