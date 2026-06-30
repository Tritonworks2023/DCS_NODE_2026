const model = require("../../model/index");

const updateCommunityGate = async (id, payload) => {
  const data = await model.communityGateType.findOneAndUpdate(
    { _id: id },
    { ...payload }
  );
  return data;
};
module.exports = { updateCommunityGate };
