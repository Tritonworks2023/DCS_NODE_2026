const model = require("../../model/index");

const getFlatManagement = async (id) => {
  const data = await model.flatManagementModel
    .findOne({
      _id: id,
      is_active: true,
    })
    .populate("community_id", "communinity_name");
  return data;
};
module.exports = { getFlatManagement };
