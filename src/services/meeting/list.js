const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listMeetings = async (query,loggedUser) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    user_type,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

if(loggedUser.role === "SUPER ADMIN") {
    queryPipeline = {
      $match: {
        is_active: true,
      },
    };
  }else {
    queryPipeline = {
      $match: user_type
        ? {
            community_id: new ObjectId(community_id),
            user_type: { $in: [new ObjectId(user_type)] },
            is_active: true,
          }
        : { is_active: true },
    }
  } 

  const recordList = await model.meetingModel.aggregate([
    queryPipeline,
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
module.exports = { listMeetings };
