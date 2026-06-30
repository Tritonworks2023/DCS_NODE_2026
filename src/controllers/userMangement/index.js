const { Router } = require("express");
const router = Router();

const { createUser } = require("./create");
const { deleteUser } = require("./delete");
const { getUser } = require("./getuser");
const { updateUser } = require("./update");
const { listUser } = require("./list");
const { verifyToken } = require("../../utils");
const { listFamily } = require("./listfamily");
const { listMyEmployees } = require("./listEmployees");
const { listMyVisitors, listMyVisitorsApproval } = require("./myvisitors");
const { listRegularVisitors } = require("./listRegularVisitors");
const { countData } = require("./count");
const { getActivities } = require("./activities");
const { activitiesCount } = require("./activityCount");
const { listDefaulters } = require("./listdefaulters");
const { listFamilyForApproval } = require("./listFamilyApproval");
const {
  userMangemnetModel,
  employeeManagementModel,
  userTypeModel,
} = require("../../model");
const { updatePassword } = require("./updatePassword");

router.get("/list", verifyToken, listUser);
router.get("/listfamily", verifyToken, listFamily);
router.get("/listmyemployees", verifyToken, listMyEmployees);
router.get("/listfamilyapproval", verifyToken, listFamilyForApproval);
router.get("/listdefaulters", verifyToken, listDefaulters);
router.get("/listmyvisitors", verifyToken, listMyVisitors);

router.get("/count", verifyToken, countData);
router.get("/listregularvisitors", verifyToken, listRegularVisitors);
router.post("/create", verifyToken, createUser);
router.get("/activities", verifyToken, getActivities);
router.get("/activitiescount", verifyToken, activitiesCount);
router.put("/listmyvisitors/approval", listMyVisitorsApproval);
router.put("/delete/:id", verifyToken, deleteUser);
router.put("/update/:id", verifyToken, updateUser);
router.get("/getuser/:id", verifyToken, getUser);
router.put("/update_pwd/:id", updatePassword);

const mongoose = require("mongoose");

router.get("/getall", async (req, res) => {
  try {
    const {
      searchKey,
      skip = 0,
      limit = 10,
      sortkey = "createdAt",
      sortOrder = "desc",
      community_id,
      user_type,
    } = req.query;

    if (!community_id) {
      return res.status(400).json({
        Status: "Failed",
        Message: "community_id is required",
        Data: [],
        Code: 400,
      });
    }

    const communityObjectId = new mongoose.Types.ObjectId(community_id);
    const searchRegex = searchKey ? new RegExp(searchKey, "i") : null;
    const sort = { [sortkey]: sortOrder === "asc" ? 1 : -1 };

    let result = [];
    let totalCount = 0;

    if (user_type) {
      const typeId = new mongoose.Types.ObjectId(user_type);
      const userType = await userTypeModel.findById(typeId);
      if (!userType) {
        return res.status(404).json({
          Status: "Failed",
          Message: "User type not found",
          Data: [],
          Code: 404,
        });
      }

      const userTypeName = userType.user_type;

      if (["TENANT", "HOUSE OWNER", "HOUSEOWNER"].includes(userTypeName)) {
        const query = {
          community_id: communityObjectId,
          user_type: typeId,
          is_active: true,
        };

        if (searchRegex) {
          query.$or = [
            { resident_name: searchRegex },
            { resident_contact_no: searchRegex },
          ];
        }

        totalCount = await userMangemnetModel.countDocuments(query);

        const users = await userMangemnetModel
          .find(query)
          .sort(sort)
          .skip(parseInt(skip))
          .limit(parseInt(limit));

        result = users.map((user) => ({
          id: user._id,
          name: user.resident_name,
          contact_no: user.resident_contact_no,
          profile_image: user.profile_image,
          country_code: user.country_code,
          role: userTypeName,
        }));

        return res.json({
          Status: "Success",
          Message: "Resident list fetched successfully",
          Data: [
            {
              pagination: [{ totalCount }],
              data: result,
            },
          ],
          Code: 200,
        });
      } else {
        const query = {
          community_id: communityObjectId,
          staff_type: typeId,
          is_active: true,
        };

        if (searchRegex) {
          query.$or = [
            { staff_name: searchRegex },
            { phone_number: searchRegex },
          ];
        }

        totalCount = await employeeManagementModel.countDocuments(query);

        const employees = await employeeManagementModel
          .find(query)
          .sort(sort)
          .skip(parseInt(skip))
          .limit(parseInt(limit));

        result = employees.map((emp) => ({
          id: emp._id,
          name: emp.staff_name,
          contact_no: emp.phone_number,
          profile_image: emp.profile_image,
          country_code: emp.country_code,
          role: userTypeName,
        }));

        return res.json({
          Status: "Success",
          Message: "Employee list fetched successfully",
          Data: [
            {
              pagination: [{ totalCount }],
              data: result,
            },
          ],
          Code: 200,
        });
      }
    } else {
      // If user_type is not provided
      const userQuery = {
        community_id: communityObjectId,
        is_active: true,
      };
      const empQuery = {
        community_id: communityObjectId,
        is_active: true,
      };

      if (searchRegex) {
        userQuery.$or = [
          { resident_name: searchRegex },
          { resident_contact_no: searchRegex },
        ];
        empQuery.$or = [
          { staff_name: searchRegex },
          { phone_number: searchRegex },
        ];
      }

      const [userCount, empCount] = await Promise.all([
        userMangemnetModel.countDocuments(userQuery),
        employeeManagementModel.countDocuments(empQuery),
      ]);
      totalCount = userCount + empCount;

      const [users, employees] = await Promise.all([
        userMangemnetModel
          .find(userQuery)
          .populate("user_type")
          .sort(sort)
          .skip(parseInt(skip))
          .limit(parseInt(limit)),
        employeeManagementModel
          .find(empQuery)
          .populate("staff_type")
          .sort(sort)
          .skip(parseInt(skip))
          .limit(parseInt(limit)),
      ]);

      const userResults = users.map((user) => ({
        id: user._id,
        name: user.resident_name,
        contact_no: user.resident_contact_no,
        profile_image: user.profile_image,
        country_code: user.country_code,
        role: user.user_type?.user_type || "UNKNOWN",
      }));

      const employeeResults = employees.map((emp) => ({
        id: emp._id,
        name: emp.staff_name,
        contact_no: emp.phone_number,
        profile_image: emp.profile_image,
        country_code: emp.country_code,
        role: emp.staff_type?.user_type || "UNKNOWN",
      }));

      result = [...userResults, ...employeeResults];

      return res.json({
        Status: "Success",
        Message: "Combined list fetched successfully",
        Data: [
          {
            pagination: [{ totalCount }],
            data: result,
          },
        ],
        Code: 200,
      });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      Status: "Failed",
      Message: "Internal Server Error",
      Data: [],
      Code: 500,
    });
  }
});

/* Testing */
// router.put("/update/:id", updateUser);
//router.get("/getuser/:id", getUser);
module.exports = router;
