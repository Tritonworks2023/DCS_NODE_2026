const { default: mongoose } = require("mongoose");
const model = require("../../model/index");
const ObjectId = mongoose.Types.ObjectId;

const listEmployees = async (query) => {
  try {
    const {
      searchKey,
      skip,
      limit,
      sortkey = "createdAt",
      sortOrder,
      communityid,
      community_id,
      user_type,
      shift,
      emp_designation,
    } = query;

    // ✅ Support both communityid and community_id
    const communityIdFinal = communityid || community_id || null;

    const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

    const searchRegex = searchKey
      ? new RegExp(["^.*", searchKey, ".*$"].join(""), "i")
      : null;

    const matchConditions = {
      is_active: true,
    };

    if (communityIdFinal) {
      matchConditions.community_id = new ObjectId(communityIdFinal);
    }

    if (user_type) {
      matchConditions.staff_type = new ObjectId(user_type);
    }

    if (emp_designation) {
      matchConditions.emp_designation = new ObjectId(emp_designation);
    }

    const searchMatch = searchKey
      ? {
          $or: [
            { staff_name: searchRegex },
            { phone_number: searchRegex },
            { email: searchRegex },
          ],
        }
      : {};

    const recordList = await model.employeeManagementModel.aggregate([
      { $match: matchConditions },
      { $match: shift ? { shift: shift } : {} },
      { $match: searchMatch },
      {
        $lookup: {
          from: "user_types",
          localField: "staff_type",
          foreignField: "_id",
          as: "staffType",
        },
      },
      {
        $lookup: {
          from: "employee_designations",
          localField: "emp_designation",
          foreignField: "_id",
          as: "designation",
        },
      },
      {
        $unwind: {
          path: "$staffType",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $unwind: {
          path: "$designation",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $addFields: {
          staffTypeName: "$staffType.user_type",
        },
      },
      {
        $addFields: {
          staffDesignationName: "$designation.designation",
        },
      },
      {
        $project: {
          staffType: 0,
          is_active: 0,
          updatedAt: 0,
          createdAt: 0,
          designation: 0,
          __v: 0,
        },
      },
      { $sort: sort },
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [
            { $skip: Number(skip) || 0 },
            { $limit: Number(limit) || 200 },
          ],
        },
      },
    ]);

    return recordList;
  } catch (error) {
    console.error("Error in listEmployees:", error);
    throw error;
  }
};

module.exports = { listEmployees };
