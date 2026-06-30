const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listAssignedParking = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id, user_id } =
    query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.userParkingModel.aggregate([
    {
      $match: community_id
        ? {
            community_id: new ObjectId(community_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $lookup: {
        from: "community_managements",
        localField: "community_id",
        foreignField: "_id",
        as: "communityInfo",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "user_id",
        foreignField: "_id",
        as: "userInfo",
      },
    },
    {
      $lookup: {
        from: "parkings",
        localField: "parking_id",
        foreignField: "_id",
        as: "parkingInfo",
      },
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

module.exports = { listAssignedParking };
