const model = require("../../model/index");
const mongoose = require("mongoose");

const listSubmittedChecklist = async (query, loggedUser) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id, user_id } =
    query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const getRole = await model.userTypeModel.findOne({
    _id: loggedUser.user_type,
  });
  const getFrontDeskRoleId = await model.employeeDesignationModel.findOne({
    designation: "FRONTDESK EXECUTIVE",
  });

  const recordList = await model.submitCheckListModel.aggregate([
    {
      $match: community_id
        ? {
            community_id: new mongoose.Types.ObjectId(community_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $match: user_id
        ? {
            $or: [
              { community_user_id: new mongoose.Types.ObjectId(user_id) },
              { assigned_to_designation: new mongoose.Types.ObjectId(user_id) },
            ],
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $lookup: {
        from: "checklist_title_codes",
        localField: "checklist_title_id",
        foreignField: "_id",
        as: "checklistInfo",
      },
    },
    { $unwind: { path: "$checklistInfo", preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: "users",
        localField: "community_user_id",
        foreignField: "_id",
        as: "userInfo",
      },
    },
    { $unwind: { path: "$userInfo", preserveNullAndEmptyArrays: true } },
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
module.exports = { listSubmittedChecklist };
