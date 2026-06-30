const { userTypeModel, employeeManagementModel } = require("../../model");
const mongoose = require("mongoose");

const addmapuserlistweb = async function (payload) {
  const { searchKey, skip, limit, sortkey, sortOrder, Map_id } = payload;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

  const getSecurityId = await userTypeModel.findOne({ user_type: "SECURITY" });

  const data = await employeeManagementModel.aggregate([
    {
      $match: {
        community_id: new mongoose.Types.ObjectId(Map_id),
        staff_type: getSecurityId._id,
      },
    },
    {
      $match: searchKey
        ? {
            $or: [
              { staff_name: { $regex: searchRegex } },
              { emp_code: { $regex: searchRegex } },
              { phone_number: { $regex: searchRegex } },
            ],
          }
        : {},
    },
    {
      $addFields: {
        _id: "$_id",
        Emp_id: "$emp_code",
        Employee_name: "$staff_name",
        Map_id: "$community_id",
        gender: "",
        contact_no: "$phone_number",
        Client_place: "",
        profile_image: "$profile_image",
      },
    },
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
      },
    },
  ]);
  return data;
};
module.exports = { addmapuserlistweb };
