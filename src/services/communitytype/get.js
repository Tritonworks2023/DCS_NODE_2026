const model = require("../../model/index");

const getCommunityType = async (id) => {
  const data = await model.communityTypeModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { getCommunityType };
