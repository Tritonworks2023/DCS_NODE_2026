const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listVehicles = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, communityId, userId } =
    query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.vehicleManagementModel.aggregate([
    {
      $match: userId
        ? {
            is_active: true,
            communityId: new ObjectId(communityId),
            user_id: new ObjectId(userId),
          }
        : { is_active: true, communityId: new ObjectId(communityId) },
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
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listVehicles };
