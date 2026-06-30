const model = require("../../model/index");

const updateCommunityType = async (id, payload) => {
  const data = await model.communityTypeModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCommunityType };
