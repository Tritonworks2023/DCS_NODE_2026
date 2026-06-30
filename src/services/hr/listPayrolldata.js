const mongoose = require("mongoose");
const model = require("../../model/index");
const { errorMsg } = require("../../utils");

const listPayrollData = async (query) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey,
    sortOrder,
    community_id,
    employee_id,
  } = query;

  const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

  const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");
  const data = await model.payroll_detailsModel.aggregate([
    {
      $match: {
        community_id: new mongoose.Types.ObjectId(community_id),
      },
    },
    {
      $lookup: {
        from: "employee_managements",
        localField: "user_id",
        foreignField: "_id",
        as: "userDetails",
      },
    },
    { $unwind: "$userDetails" },
    {
      $project: {
        community_id: 1,
        user_id: 1,
        basic_salary: 1,
        bank_name: 1,
        account_no: 1,
        epf_employer: 1,
        epf_employee: 1,
        social_security_policy_employer: 1,
        social_security_policy_employee: 1,
        eis_employer: 1,
        eis_employee: 1,
        createdAt: 1,
        updatedAt: 1,

        // add user fields here
        user_name: "$userDetails.staff_name",
      },
    },
  ]);

  // 🔓 decrypt the fields manually using your schema instance
  const decryptedData = data.map((item) => {
    const temp = new model.payroll_detailsModel(item);
    const decrypted = temp.getDecrypted(); // your decrypt function

    return {
      ...item, // keep lookup fields (user data)
      ...decrypted, // overwrite encrypted fields with decrypted
    };
  });

  return decryptedData;
};

module.exports = { listPayrollData };
