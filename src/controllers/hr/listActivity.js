const model = require("../../model");
const listActivity = async (req, res, next) => {
  try {
    console.log(req.loggedUser, "=====logged user=====");
    const getDesignation = await model.employeeManagementModel.findOne({
      _id: req.loggedUser.userId,
    });
    if (!getDesignation) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Designation not found",
        Code: 404,
      });
    }
    // Step 2: Check if this designation exists in employee table (level1_approver or level2_approver)
    const checkEmployee = await model.employeeManagementModel.findOne({
      $or: [
        { level1_approver_designation: getDesignation.emp_designation },
        { level2_approver_designation: getDesignation.emp_designation },
      ],
    });

    if (!checkEmployee) {
      data = [
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Public Holidays",
          url: "https://hiveconnect.my/api/upload/publicholiday.png",
        },
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Leave Balance",
          url: "https://hiveconnect.my/api/upload/leavebalance.png",
        },
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Apply Leave/Time Off",
          url: "https://hiveconnect.my/api/upload/leave.png",
        },
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Payslip",
          url: "https://hiveconnect.my/api/upload/payslip.png",
        },
      ];
    } else {
      data = [
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Public Holidays",
          url: "https://hiveconnect.my/api/upload/publicholiday.png",
        },
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Leave Balance",
          url: "https://hiveconnect.my/api/upload/leavebalance.png",
        },
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Apply Leave/Time Off",
          url: "https://hiveconnect.my/api/upload/leave.png",
        },
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Approvals",
          url: "https://hiveconnect.my/api/upload/permissons.png",
        },
        {
          community_id: "68cd9480f3a0c6b017d0c898",
          title: "Payslip",
          url: "https://hiveconnect.my/api/upload/payslip.png",
        },
      ];
    }

    return res.json({
      Status: "Success",
      Message: "Hr Activity Listed Successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listActivity };
