const model = require("../../model/index");

const deleteCommunity = async (id) => {
  const data = await model.communityManagementModel.findOneAndUpdate(
    { _id: id },
    { $set: { is_active: false } }
  );
  return data;
};
module.exports = { deleteCommunity };
