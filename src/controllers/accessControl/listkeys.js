const { accessContrlService } = require("../../services/index");
const utils = require("../../utils/index");

const listKeys = async (req, res, next) => {
  try {
    // const data = await accessContrlService.listAccess(req.query);

    return res.json({
      Status: "Success",
      Message: utils.successMsg.ACCESS_FETCHED_SUCCESSFULLY,
      Data: [
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/visitorIMG.png",
          name: "Visitors",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/serviceproviderIMG.png",
          name: "Regular Visitors",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/pointcheckimage.png",
          name: "Clocking",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/rollcall.png",
          name: "Roll Call",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/chat.png",
          name: "Chat",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/securityalertIMG.png",
          name: "Security Alerts",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/notesIMG.png",
          name: "Notice",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/gates.png",
          name: "Gates",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/visitorIMG.png",
          name: "Residents",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/employee.png",
          name: "Employees",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/tracking.png",
          name: "Tracking",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/tracking.png",
          name: "Internal Task",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/helpdesk.png",
          name: "Complaints",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/asset.png",
          name: "Assets",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/inventory.png",
          name: "Inventory",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/Bills.png",
          name: "Bills",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/notesIMG.png",
          name: "Attendance",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/amenity.png",
          name: "Amenity",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/hr.png",
          name: "HR",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/2025-11-08-06-54-08_form.png",
          name: "Checklist/Forms",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/sos.png",
          name: "SOS",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/2025-12-17-06-03-59_dooraccess.png",
          name: "Door Access",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/profile.png",
          name: "Profile",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/defaulters.png",
          name: "Defaulters",
        },
        {
          value: true,
          icon: "https://hiveconnect.my/api/upload/familyapproval.png",
          name: "Family Approvals",
        },
      ],
      Code: 200,
    });
  } catch (error) {
    console.log(error, "==========error========");
    next(error);
  }
};
module.exports = { listKeys };
