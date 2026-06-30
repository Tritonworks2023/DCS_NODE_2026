const model = require("../../model/index");

const updateLike = async (id, payload) => {
  const data = await model.advertisementModel.findOneAndUpdate({ _id: id }, {});
  const updateLike = await model.advertisementModel.findOneAndUpdate(
    { _id: data._id },
    {
      likes: data.likes + 1,
    },
    { new: true }
  );
  return updateLike;
};
module.exports = { updateLike };
