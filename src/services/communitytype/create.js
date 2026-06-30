const model = require("../../model/index");

const createCommunityType = async (payload) => {
  const data = await model.communityTypeModel.create({ ...payload });
  return data;
};
module.exports = { createCommunityType };
