const model = require("../../model/index");

const createCommunity = async (payload) => {
  const data = await model.communityManagementModel.create({ ...payload });
  return data;
};
module.exports = { createCommunity };
