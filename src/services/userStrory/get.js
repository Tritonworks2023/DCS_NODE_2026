const model = require("../../model/index");

const getStory = async (id) => {
  const data = await model.StoryModel.findOne({
    _id: id,
  });
  return data;
};
module.exports = { getStory };
