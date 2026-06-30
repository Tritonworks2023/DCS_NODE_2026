const model = require("../../model/index");

const getTaskComment = async (id) => {
  const data = await model.taskCommentModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getTaskComment };
