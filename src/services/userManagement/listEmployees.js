const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listMyEmployees = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, communityId, createdBy } =
    query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.employeeManagementModel.aggregate([
    {
      $match: communityId
        ? {
            community_id: new ObjectId(communityId),
            created_by: new ObjectId(createdBy),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $match: searchKey
        ? {
            $or: [
              {
                resident_name: searchRegex,
              },
              {
                resident_contact_no: searchRegex,
              },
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
module.exports = { listMyEmployees };
