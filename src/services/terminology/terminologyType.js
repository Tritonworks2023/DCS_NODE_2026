const model = require("../../model/index");
const mongoose = require("mongoose");

const listTerminologyType = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, communityId } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.communityManagementModel.aggregate([
    {
      $match: communityId
        ? { is_active: true, _id: new mongoose.Types.ObjectId(communityId) }
        : { is_active: true },
    },
    {
      $match: searchKey
        ? {
            $or: [{}],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $project: {
        terminology_list: 1,
      },
    }
  ]);
  return recordList;
};
module.exports = { listTerminologyType };
