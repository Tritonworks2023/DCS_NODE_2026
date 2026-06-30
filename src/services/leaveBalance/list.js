const model = require("../../model/index");
const mongoose = require("mongoose");

const listLeaveBal = async (query) => {
  const { searchKey, skip, limit, sortkey, sortOrder, employee_id } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const recordList = await model.leaveBalanceModel.aggregate([
    {
      $match: employee_id
        ? {
            employee_id: new mongoose.Types.ObjectId(employee_id),
            is_active: true,
          }
        : { is_active: true },
    },
    {
      $lookup: {
        from: "employee_managements",
        localField: "employee_id",
        foreignField: "_id",
        as: "employee",
      },
    },
    { $unwind: { path: "$employee", preserveNullAndEmptyArrays: true } },
    { $addFields: { employeeName: "$employee.staff_name" } },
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
module.exports = { listLeaveBal };
