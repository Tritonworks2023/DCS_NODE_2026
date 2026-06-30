const model = require("../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

const listAdminAccess = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.adminAccessControlModel.aggregate([
    {
      $match: community_id
        ? {
            community_id: new mongoose.Types.ObjectId(community_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $lookup: {
        from: "user_types",
        localField: "role_id",
        foreignField: "_id",
        as: "roleData",
      },
    },
    { $unwind: { path: "$roleData", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "employee_designations",
        localField: "designation_id",
        foreignField: "_id",
        as: "designationData",
      },
    },
    { $unwind: { path: "$designationData", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "users",
        localField: "user_id",
        foreignField: "_id",
        as: "userData",
      },
    },
    { $unwind: { path: "$userData", preserveNullAndEmptyArrays: true } },
    {
      $match: searchKey
        ? {
            $or: [{}],
          }
        : {},
    },
    {
      $addFields: {
        username: "$userData.resident_name",
        rolename: "$roleData.user_type",
        designationname: "$designationData.designation",
      },
    },
    {
      $sort: sort,
    },
    { $project: { userData: 0, roleData: 0, designationData: 0 } },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return recordList;
};
module.exports = { listAdminAccess };
