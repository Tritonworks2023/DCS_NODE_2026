const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment-timezone");

const listVisitor = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    communityId,
    community_user_id,
    date,
    visitor_role,
  } = query;

  const sort = {
    [sortkey ? sortkey : "createdAt"]:
      !sortOrder || sortOrder === "DESC" ? -1 : 1,
  };

  // 👇 Single date filter (based on 'att_date')

  let matchStage = {
    is_active: true,
  };
  if (date) {
    const selectedDate = moment
      .tz(date, "Asia/Kuala_Lumpur")
      .startOf("day")
      .toDate();
    const endDate = moment.tz(date, "Asia/Kuala_Lumpur").endOf("day").toDate();

    matchStage.createdAt = {
      $gte: selectedDate,
      $lt: endDate,
    };
  }

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.visitorManagementModel.aggregate([
    {
      $match: communityId
        ? { is_active: true, community_id: new ObjectId(communityId) }
        : {},
    },
    {
      $match: visitor_role
        ? { is_active: true, visitor_role: visitor_role }
        : {},
    },
    { $match: matchStage },
    {
      $match: community_user_id
        ? {
            is_active: true,
            community_user_id: new ObjectId(community_user_id),
          }
        : {},
    },
    {
      $match: searchKey
        ? {
            $or: [
              { visitor_name: searchRegex },
              { visitor_phone_no: searchRegex },
              { visitor_vehicle_no: searchRegex },
              { visitor_entry_time: searchRegex },
            ],
          }
        : {},
    },

    {
      $sort: sort,
    },
    {
      $project: {
        is_active: 0,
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
module.exports = { listVisitor };
