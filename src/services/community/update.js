const model = require("../../model/index");

const updateCommunity = async (id, payload) => {
  const data = await model.communityManagementModel.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCommunity };
