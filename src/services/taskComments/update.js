const model = require("../../model/index");

const updateTaskComment = async (id, payload) => {
  const data = await model.taskCommentModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateTaskComment };
