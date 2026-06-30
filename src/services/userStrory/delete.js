const model = require("../../model/index");

const deleteStory = async (id) => {
  const data = await model.StoryModel.deleteOne({ _id: id });
  return data;
};
module.exports = { deleteStory };
