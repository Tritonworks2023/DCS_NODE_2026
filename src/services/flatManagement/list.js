const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listFlatManagement = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey = "createdAt",
    sortOrder = "DESC",
    community_id,
    terminology_no,
    terminology,
    sub_terminology,
  } = query;

  const sort = { [sortkey]: sortOrder === "DESC" ? -1 : 1 };
  const searchRegex = searchKey ? new RegExp(`.*${searchKey}.*`, "i") : null;

  // Build match condition dynamically
  const matchConditions = {};

  if (community_id) {
    matchConditions.community_id = new ObjectId(community_id);
  }

  if (terminology_no) {
    matchConditions.terminology_no = terminology_no;
  }

   if (terminology) {
    matchConditions.terminology = new ObjectId(terminology);
    
  }

  
   if (sub_terminology) { 
    matchConditions.sub_terminology_id = new ObjectId(sub_terminology);
  
  }

  matchConditions.is_active = true;

  const searchMatch = searchRegex
    ? {
        $or: [
          { flat_no: { $regex: searchRegex } },
          { block: { $regex: searchRegex } },
        ],
      }
    : {};

  const recordList = await model.flatManagementModel.aggregate([
    { $match: matchConditions },
    ...(searchKey ? [{ $match: searchMatch }] : []),
    { $sort: sort },
    {
      $lookup: {
        from: "terminologies",
        localField: "terminology",
        foreignField: "_id",
        as: "terminologyInfo",
      },
    },
    {
      $unwind: {
        path: "$terminologyInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
     {
      $lookup: {
        from: "sub_terminologies",
        localField: "sub_terminology",
        foreignField: "_id",
        as: "subterminologyInfo",
      },
    },
    {
      $unwind: {
        path: "$subterminologyInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        terminologyName: "$terminologyInfo.terminology_name",
        subterminologyName: "$subterminologyInfo.sub_terminology_name",
      },
    },
    {
      $project: {
        is_active: 0,
        updatedAt: 0,
        createdAt: 0,
        terminologyInfo: 0,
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

module.exports = { listFlatManagement };
