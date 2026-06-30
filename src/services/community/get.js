const model = require("../../model/index");

const communityById = async (id) => {
  const data = await model.communityManagementModel.findOne({
    _id: id,
    is_active: true,
  });
  return data;
};
module.exports = { communityById };
