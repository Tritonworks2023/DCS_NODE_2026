const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listFamilyForApproval = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, communityId, createdBy } =
    query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.userMangemnetModel.aggregate([
    {
      $match: communityId
        ? {
            community_id: new ObjectId(communityId),
            id_admin_approved: false,
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $lookup: {
        from: "flat_managements",
        localField: "flat_id",
        foreignField: "_id",
        as: "flat_info",
      },
    },
    {
      $unwind: {
        path: "$flat_info",
        preserveNullAndEmptyArrays: true,
      },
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
module.exports = { listFamilyForApproval };
