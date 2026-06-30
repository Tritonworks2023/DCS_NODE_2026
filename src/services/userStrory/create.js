const model = require("../../model/index");

const createStory = async (payload) => {
  const data = await model.StoryModel.create({ ...payload });
  return data;
};
module.exports = { createStory };
