const model = require("../../model/index");

const updateStory = async (id, payload) => {
  const data = await model.StoryModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateStory };
