const model = require("../../model/index");

const deleteCommunityType = async (id) => {
  const data = await model.communityTypeModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteCommunityType };
