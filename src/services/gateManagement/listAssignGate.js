const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listAssignedGate = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    assigned_id,
    date,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.assignGateModel.aggregate([
    {
      $match:
        community_id && assigned_id
          ? {
              community_id: new ObjectId(community_id),
              security_id: new ObjectId(security_id),
              is_active: true,
            }
          : { community_id: new ObjectId(community_id), is_active: true },
    },
    {
      $match: date
        ? {
            date: { $in: [date] },
            is_active: true,
          }
        : {},
    },
    {
      $match: searchKey
        ? {
            $or: [{}],
          }
        : {},
    },
    {
      $lookup: {
        from: "employee_managements",
        localField: "security_id",
        foreignField: "_id",
        as: "securityInfo",
      },
    },
    {
      $lookup: {
        from: "community_gates",
        localField: "gate_id",
        foreignField: "_id",
        as: "gateInfo",
      },
    },
    {
      $unwind: {
        path: "$securityInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $unwind: {
        path: "$gateInfo",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $addFields: {
        gateNumber: "$gateInfo.gate_no",
        gateType: "$gateInfo.gate_type",
        securtyName: "$securityInfo.staff_name",
        securityNumber: "$securityInfo.phone_number",
        countryCode: "$securityInfo.country_code",
      },
    },
    {
      $project: {
        securityInfo: 0,
        gateInfo: 0,
      },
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
module.exports = { listAssignedGate };
