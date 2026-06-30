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
          icon: "",
          main_activity: "Dashboard",
          code: "DA",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Attendance",
          code: "AT",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Point Tracking",
          code: "PT",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Access Control",
          code: "AC",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Admin Access",
          code: "AD",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Master Configuration",
          code: "MC",
          sub_activity: [
            { value: true, icon: "", name: "Terminology", code: "TE" },
            { value: true, icon: "", name: "Sub Terminology", code: "ST" },
            { value: true, icon: "", name: "Language", code: "LA" },
            { value: true, icon: "", name: "Resident Type", code: "RT" },
            {
              value: true,
              icon: "",
              name: "Service Provider Type",
              code: "SP",
            },
            { value: true, icon: "", name: "Property Type", code: "PT" },
            { value: true, icon: "", name: "House Type", code: "HT" },
            { value: true, icon: "", name: "Location", code: "LO" },
            { value: true, icon: "", name: "Inventory", code: "IN" },
            { value: true, icon: "", name: "Inventory Tracking", code: "IT" },
            { value: true, icon: "", name: "Gate Management", code: "GM" },
            {
              value: true,
              icon: "",
              name: "Gaurd Patrolling Points",
              code: "GP",
            },
            { value: true, icon: "", name: "Security Alerts", code: "SA" },
            { value: true, icon: "", name: "Invoice Setup", code: "IS" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Budget Management",
          code: "BM",
          sub_activity: [
            { value: true, icon: "", name: "Budget", code: "BU" },
            { value: true, icon: "", name: "Budget Account", code: "BA" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Communication",
          code: "CO",
          sub_activity: [
            { value: true, icon: "", name: "Banner", code: "BN" },
            { value: true, icon: "", name: "Meeting", code: "ME" },
            { value: true, icon: "", name: "Advertisement", code: "AD" },
            { value: true, icon: "", name: "Notice Board", code: "NB" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Asset",
          code: "AS",
          sub_activity: [
            { value: true, icon: "", name: "Category", code: "CA" },
            { value: true, icon: "", name: "Asset Management", code: "AM" },
            { value: true, icon: "", name: "Asset Maintenance", code: "AT" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Amenity",
          code: "AM",
          sub_activity: [
            { value: true, icon: "", name: "Amenity", code: "AM" },
            { value: true, icon: "", name: "Slots", code: "SL" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Purchase Management",
          code: "PM",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Discover",
          code: "DI",
          sub_activity: [
            { value: true, icon: "", name: "Category Management", code: "CM" },
            {
              value: true,
              icon: "",
              name: "Sub Category Management",
              code: "SC",
            },
            { value: true, icon: "", name: "Place Management", code: "PM" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Property Management",
          code: "PR",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Finance",
          code: "FI",
          sub_activity: [
            { value: true, icon: "", name: "Income", code: "IN" },
            { value: true, icon: "", name: "Expense", code: "EX" },
            { value: true, icon: "", name: "Profit and Loss", code: "PL" },
            { value: true, icon: "", name: "Current Asset Entry", code: "CA" },
            { value: true, icon: "", name: "Liability Entry", code: "LE" },
            { value: true, icon: "", name: "Income/Expense", code: "IE" },
            { value: true, icon: "", name: "Invoice Bills", code: "IB" },
            { value: true, icon: "", name: "Balance Sheet Report", code: "BS" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Resident Management",
          code: "RM",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Service Provider",
          code: "SP",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Service Provider Designation",
          code: "SD",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Condominium Management",
          code: "CM",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Emergency Contact",
          code: "EC",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Parking Management",
          code: "PK",
          sub_activity: [
            { value: true, icon: "", name: "Parking", code: "PA" },
          ],
        },
        {
          value: true,
          icon: "",
          main_activity: "Vendor Management",
          code: "VM",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Committee Management",
          code: "CM",
          sub_activity: [],
        },
        {
          value: true,
          icon: "",
          main_activity: "Help Desk",
          code: "HD",
          sub_activity: [],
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
