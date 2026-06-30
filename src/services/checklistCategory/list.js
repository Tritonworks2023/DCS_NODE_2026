const model = require("../../model/index");
const mongoose = require("mongoose");

const listChecklistCategory = async (query, loggedUser) => {
  const { searchKey, skip, limit, sortkey, sortOrder, community_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const getRole = await model.userTypeModel.findOne({
    _id: loggedUser.user_type,
  });

  const getEmployee = await model.employeeManagementModel
    .findOne({ _id: loggedUser.userId })
    .populate("staff_type");
  let matchstage;
  if (getRole) {
    if (getRole.user_type === "TENANT" || getRole.user_type === "RESIDENT") {
      matchstage = { checklistCategory: "FORMS" };
    }
  } else if (getEmployee) {
    if (getEmployee.staff_type.user_type === "MAINTENANCE") {
      matchstage = { checklistCategory: "MAINTENANCE CHECKLIST" };
    } else {
      matchstage = {
        checklistCategory: { $nin: ["MAINTENANCE CHECKLIST"] },
      };
    }
  }

  const recordList = await model.checklistCategoryModel.aggregate([
    {
      $match: community_id
        ? {
            community_id: new mongoose.Types.ObjectId(community_id),
            is_active: true,
          }
        : { is_active: true },
    },
    { $match: matchstage ? matchstage : {} },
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
module.exports = { listChecklistCategory };
