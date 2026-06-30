const model = require("../../model/index");
const mongoose = require("mongoose");

const listVisitorParkingBooking = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    communityId,
    community_user_id,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.visitorParkingBookingModel.aggregate([
    {
      $match: communityId
        ? { is_active: true, communityId: communityId }
        : { is_active: true },
    },
    {
      $match: community_user_id
        ? {
            community_user_id: new mongoose.Types.ObjectId(community_user_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $match: searchKey
        ? {
            $or: [{ vehicle_no: searchRegex }],
          }
        : {},
    },
    {
      $sort: sort,
    },
    {
      $project: {
        is_active: 0,
        updatedAt: 0,
        createdAt: 0,
        __v: 0,
      },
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

module.exports = { listVisitorParkingBooking };
