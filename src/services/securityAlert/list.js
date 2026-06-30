const { default: mongoose } = require("mongoose");
const model = require("../../model/index");

const listSecurityAlert = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, subCatId } = query;
  console.log("query>>>>>>", query);

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.securityAlertModel.aggregate([
    {
      $match: {
        is_active: true,
        ...(subCatId && {
          sub_alert_type: new mongoose.Types.ObjectId(subCatId),
        }),
      },
    },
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
module.exports = { listSecurityAlert };
