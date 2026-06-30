const model = require("../../model/index");

const createTaskComment = async (payload) => {
  const data = await model.taskCommentModel.create({ ...payload });
  return data;
};
module.exports = { createTaskComment };
