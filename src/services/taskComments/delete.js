const model = require("../../model/index");

const deleteTaskComment = async (id) => {
  const data = await model.taskCommentModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteTaskComment };
