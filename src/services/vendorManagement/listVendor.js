const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listVendor = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    communityId,
    vendor_type,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.vendorManagementModel.aggregate([
    {
      $match:
        communityId && vendor_type
          ? {
              community_id: new ObjectId(communityId),
              vendor_type: new ObjectId(vendor_type),
              is_active: true,
            }
          : { community_id: new ObjectId(communityId), is_active: true },
    },
    {
      $match: searchKey
        ? {
            $or: [
              { vendor_name: searchRegex },
              { vendor_phone_no: searchRegex },
              // { vendor_address: searchRegex },
              { vendor_id: searchRegex },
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
module.exports = { listVendor };
