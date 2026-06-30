const { Router } = require("express");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const router = Router();

const { createEmployee } = require("./create");
const { deleteEmployee } = require("./delete");
const { getEmployee, getEmployee1 } = require("./getuser");
const { updateEmployee } = require("./update");
const { listEmployees } = require("./list");
const { listDepartment } = require("./listedpt");
const { verifyToken } = require("../../utils");
const { userTypeModel, employeeManagementModel } = require("../../model");
const { updatePassword } = require("./updatePassword");

router.get("/list", verifyToken, listEmployees);
router.get("/listdept", verifyToken, listDepartment);
router.post("/create", verifyToken, createEmployee);
router.put("/delete/:id", verifyToken, deleteEmployee);
router.put("/update/:id", verifyToken, updateEmployee);
router.get("/getemployee", verifyToken, getEmployee);
router.put("/update_pwd/:id", verifyToken, updatePassword);

// for admin
router.get("/getemployeebyId/:id", verifyToken, getEmployee1);

// router.get("/list-service-providers", async (req, res) => {
//   try {
//     const {
//       searchKey,
//       skip = 0,
//       limit = 20,
//       sortkey = "createdAt",
//       sortOrder = "DESC",
//       community_id,
//     } = req.query;

//     // Step 1: Find SERVICE PROVIDER user_type _id
//     const serviceProviderType = await userTypeModel
//       .findOne({ user_type: "SERVICE PROVIDER" })
//       .lean();

//     if (!serviceProviderType) {
//       return res.json({
//         Status: "Failure",
//         Message: "SERVICE PROVIDER type not found",
//         Data: [],
//         Code: 404,
//       });
//     }

//     // Step 2: Build match conditions
//     const matchConditions = {
//       staff_type: serviceProviderType._id,
//       is_active: true,
//     };

//     if (community_id && ObjectId.isValid(community_id)) {
//       matchConditions.community_id = new ObjectId(community_id);
//     }

//     // Search condition
//     const searchMatch =
//       searchKey && searchKey.trim() !== ""
//         ? {
//             $or: [
//               { staff_name: new RegExp(searchKey, "i") },
//               { phone_number: new RegExp(searchKey, "i") },
//             ],
//           }
//         : {};

//     const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

//     // Step 3: Aggregation with pagination
//     const result = await employeeManagementModel.aggregate([
//       { $match: matchConditions },
//       { $match: searchMatch },
//       {
//         $lookup: {
//           from: "user_types",
//           localField: "staff_type",
//           foreignField: "_id",
//           as: "staff_type",
//         },
//       },
//       { $unwind: { path: "$staff_type", preserveNullAndEmptyArrays: true } },
//       {
//         $lookup: {
//           from: "community_managements",
//           localField: "community_id",
//           foreignField: "_id",
//           as: "community_id",
//         },
//       },
//       { $unwind: { path: "$community_id", preserveNullAndEmptyArrays: true } },
//       { $sort: sort },
//       {
//         $facet: {
//           pagination: [{ $count: "totalCount" }],
//           data: [
//             { $skip: Number(skip) || 0 },
//             { $limit: Number(limit) || 20 },
//           ],
//         },
//       },
//     ]);

//     return res.json({
//       Status: "Success",
//       Message: "Member Details Fetched Successfully",
//       Data: result,
//       Code: 200,
//     });
//   } catch (error) {
//     console.error(error);
//     return res.json({
//       Status: "Failure",
//       Message: error.message || "Server Error",
//       Data: [],
//       Code: 500,
//     });
//   }
// });

router.get("/list-service-providers", async (req, res) => {
  try {
    const {
      searchKey,
      skip = 0,
      limit = 20,
      sortkey = "createdAt",
      sortOrder = "DESC",
      communityid,
    } = req.query;

    const serviceProviderType = await userTypeModel
      .findOne({ user_type: "SERVICE PROVIDER" })
      .lean();

    if (!serviceProviderType) {
      return res.json({
        Status: "Failure",
        Message: "SERVICE PROVIDER type not found",
        Data: [],
        Code: 404,
      });
    }

    const matchConditions = {
      staff_type: serviceProviderType._id,
      is_active: true,
    };

    if (communityid && ObjectId.isValid(communityid)) {
      matchConditions.community_id = new ObjectId(communityid);
    }

    const searchMatch =
      searchKey && searchKey.trim() !== ""
        ? {
            $or: [
              { staff_name: new RegExp(searchKey, "i") },
              { phone_number: new RegExp(searchKey, "i") },
              { emp_ic: new RegExp(searchKey, "i") },
              { emp_code: new RegExp(searchKey, "i") },
            ],
          }
        : {};

    const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

    const result = await employeeManagementModel.aggregate([
      { $match: matchConditions },
      { $match: searchMatch },

      // Group by phone_number to get distinct entries
      {
        $group: {
          _id: "$phone_number",
          doc: { $first: "$$ROOT" }, // Take the first document of each phone_number
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },

      // Lookups for population
      {
        $lookup: {
          from: "user_types",
          localField: "staff_type",
          foreignField: "_id",
          as: "staff_type",
        },
      },
      { $unwind: { path: "$staff_type", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "community_managements",
          localField: "community_id",
          foreignField: "_id",
          as: "community_id",
        },
      },
      { $unwind: { path: "$community_id", preserveNullAndEmptyArrays: true } },

      { $sort: sort },

      // Pagination
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 20 }],
        },
      },
    ]);

    return res.json({
      Status: "Success",
      Message: "Member Details Fetched Successfully",
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.error(error);
    return res.json({
      Status: "Failure",
      Message: error.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
});

router.get("/list-employee", async (req, res) => {
  try {
    const {
      searchKey,
      skip,
      limit,
      sortkey = "createdAt",
      sortOrder = "DESC",
      community_id,
      staff_type,
      emp_designation,
    } = req.query;

    const serviceProviderType = await userTypeModel

      .findOne({}) // user_type: "EMPLOYEE"  updated on 22-10-2025 to list all employees
      .lean();

    console.log("serviceProviderType", serviceProviderType);

    if (!serviceProviderType) {
      return res.json({
        Status: "Failure",
        Message: "EMPLOYEE type not found",
        Data: [],
        Code: 404,
      });
    }

    const matchConditions = {
      // staff_type: serviceProviderType._id,
      is_active: true,
    };

    if (community_id && ObjectId.isValid(community_id)) {
      matchConditions.community_id = new ObjectId(community_id);
    }

    if (staff_type && ObjectId.isValid(staff_type)) {
      matchConditions.staff_type = new ObjectId(staff_type);
    }

    if (emp_designation && ObjectId.isValid(emp_designation)) {
      matchConditions.emp_designation = new ObjectId(emp_designation);
    }

    const searchMatch =
      searchKey && searchKey.trim() !== ""
        ? {
            $or: [
              { staff_name: new RegExp(searchKey, "i") },
              { phone_number: new RegExp(searchKey, "i") },
            ],
          }
        : {};

    const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

    const result = await employeeManagementModel.aggregate([
      { $match: matchConditions },
      { $match: searchMatch },

      // Group by phone_number to get distinct entries
      {
        $group: {
          _id: "$phone_number",
          doc: { $first: "$$ROOT" }, // Take the first document of each phone_number
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },

      // Lookups for population
      {
        $lookup: {
          from: "user_types",
          localField: "staff_type",
          foreignField: "_id",
          as: "staff_type",
        },
      },
      { $unwind: { path: "$staff_type", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "community_managements",
          localField: "community_id",
          foreignField: "_id",
          as: "community_id",
        },
      },
      { $unwind: { path: "$community_id", preserveNullAndEmptyArrays: true } },

      { $sort: sort },

      // Pagination
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 20 }],
        },
      },
    ]);

    return res.json({
      Status: "Success",
      Message: "Member Details Fetched Successfully",
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.error(error);
    return res.json({
      Status: "Failure",
      Message: error.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
});

router.get("/list-security", async (req, res) => {
  try {
    const {
      searchKey,
      skip = 0,
      limit = 20,
      sortkey = "createdAt",
      sortOrder = "DESC",
      community_id,
    } = req.query;

    const serviceProviderType = await userTypeModel

      .findOne({ user_type: "SECURITY" })
      .lean();

    console.log("serviceProviderType", serviceProviderType);

    if (!serviceProviderType) {
      return res.json({
        Status: "Failure",
        Message: "SECURITY type not found",
        Data: [],
        Code: 404,
      });
    }

    const matchConditions = {
      staff_type: serviceProviderType._id,
      is_active: true,
    };

    if (community_id && ObjectId.isValid(community_id)) {
      matchConditions.community_id = new ObjectId(community_id);
    }

    const searchMatch =
      searchKey && searchKey.trim() !== ""
        ? {
            $or: [
              { staff_name: new RegExp(searchKey, "i") },
              { phone_number: new RegExp(searchKey, "i") },
            ],
          }
        : {};

    const sort = { [sortkey]: !sortOrder || sortOrder === "DESC" ? -1 : 1 };

    const result = await employeeManagementModel.aggregate([
      { $match: matchConditions },
      { $match: searchMatch },

      // Group by phone_number to get distinct entries
      {
        $group: {
          _id: "$phone_number",
          doc: { $first: "$$ROOT" }, // Take the first document of each phone_number
        },
      },
      { $replaceRoot: { newRoot: "$doc" } },

      // Lookups for population
      {
        $lookup: {
          from: "user_types",
          localField: "staff_type",
          foreignField: "_id",
          as: "staff_type",
        },
      },
      { $unwind: { path: "$staff_type", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "community_managements",
          localField: "community_id",
          foreignField: "_id",
          as: "community_id",
        },
      },
      { $unwind: { path: "$community_id", preserveNullAndEmptyArrays: true } },

      { $sort: sort },

      // Pagination
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 20 }],
        },
      },
    ]);

    return res.json({
      Status: "Success",
      Message: "SECURITY Details Fetched Successfully",
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.error(error);
    return res.json({
      Status: "Failure",
      Message: error.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
});

router.get("/service-provider/phone", async (req, res) => {
  try {
    const {
      phone,
      country_code,
      searchKey,
      skip = 0,
      limit = 20,
      sortkey = "createdAt",
      sortOrder = "DESC",
      community_id,
    } = req.query;

    console.log("country_code", country_code);
    console.log("phone", phone);

    // Step 1: Find SERVICE PROVIDER user_type _id
    const serviceProviderType = await userTypeModel
      .findOne({ user_type: "SERVICE PROVIDER" })
      .lean();

    if (!serviceProviderType) {
      return res.json({
        Status: "Failure",
        Message: "SERVICE PROVIDER type not found",
        Data: [],
        Code: 404,
      });
    }

    // Step 2: Build match condition
    const matchConditions = {
      staff_type: serviceProviderType._id,
      phone_number: phone,
      country_code: country_code,
      is_active: true,
    };

    if (community_id && ObjectId.isValid(community_id)) {
      matchConditions.community_id = new ObjectId(community_id);
    }

    const searchMatch =
      searchKey && searchKey.trim() !== ""
        ? {
            $or: [
              { staff_name: { $regex: searchKey, $options: "i" } },
              { phone_number: { $regex: searchKey, $options: "i" } },
            ],
          }
        : {};

    const sort = {
      [sortkey]: sortOrder === "DESC" ? -1 : 1,
    };

    // Step 3: Aggregation
    // const employee = await employeeManagementModel.aggregate([
    //   { $match: matchConditions },
    //   { $match: searchMatch },
    //   {
    //     $lookup: {
    //       from: "user_types",
    //       localField: "staff_type",
    //       foreignField: "_id",
    //       as: "staff_type_info",
    //     },
    //   },
    //   {
    //     $lookup: {
    //       from: "community_managements",
    //       localField: "community_id",
    //       foreignField: "_id",
    //       as: "community_info",
    //     },
    //   },
    //   { $unwind: { path: "$staff_type_info", preserveNullAndEmptyArrays: true } },
    //   { $unwind: { path: "$community_info", preserveNullAndEmptyArrays: true } },
    //   { $sort: sort },
    //   {
    //     $facet: {
    //       pagination: [{ $count: "totalCount" }],
    //       data: [
    //         { $skip: Number(skip) || 0 },
    //         { $limit: Number(limit) || 20 },
    //       ],
    //     },
    //   },
    // ]);

    const employee = await employeeManagementModel.aggregate([
      { $match: matchConditions },
      { $match: searchMatch },

      // Join with user_types
      {
        $lookup: {
          from: "user_types",
          localField: "staff_type",
          foreignField: "_id",
          as: "staff_type_info",
        },
      },

      // Join with community_managements
      {
        $lookup: {
          from: "community_managements",
          localField: "community_id",
          foreignField: "_id",
          as: "community_info",
        },
      },

      // Join with users for created_by
      {
        $lookup: {
          from: "users",
          localField: "created_by",
          foreignField: "_id",
          as: "user_details",
        },
      },
      { $unwind: { path: "$user_details", preserveNullAndEmptyArrays: true } },

      // Join with flat_managements using flat_id from user_details
      {
        $lookup: {
          from: "flat_managements",
          localField: "user_details.flat_id",
          foreignField: "_id",
          as: "flat_details",
        },
      },
      { $unwind: { path: "$flat_details", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "terminologies",
          localField: "community_info.flat_terminology",
          foreignField: "_id",
          as: "terminology_info",
        },
      },
      {
        $unwind: {
          path: "$terminology_info",
          preserveNullAndEmptyArrays: true,
        },
      },

      {
        $lookup: {
          from: "sub_terminologies",
          localField: "community_info.sub_terminology",
          foreignField: "_id",
          as: "sub_terminology_info",
        },
      },
      {
        $unwind: {
          path: "$sub_terminology_info",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Unwind other lookups
      {
        $unwind: { path: "$staff_type_info", preserveNullAndEmptyArrays: true },
      },
      {
        $unwind: { path: "$community_info", preserveNullAndEmptyArrays: true },
      },

      { $sort: sort },

      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 20 }],
        },
      },
    ]);

    if (!employee || !employee[0].data.length) {
      return res.json({
        Status: "Failure",
        Message: "Service provider not found",
        Data: [],
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: "Service provider details fetched successfully",
      Data: employee,
      Code: 200,
    });
  } catch (error) {
    console.error(error);
    return res.json({
      Status: "Failure",
      Message: error.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
});

router.get("/service-provider/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Step 1: Find SERVICE PROVIDER user_type _id
    const serviceProviderType = await userTypeModel
      .findOne({ user_type: "SERVICE PROVIDER" })
      .lean();

    if (!serviceProviderType) {
      return res.json({
        Status: "Failure",
        Message: "SERVICE PROVIDER type not found",
        Data: [],
        Code: 404,
      });
    }

    // Step 2: Find employee by ID and check if it's a service provider
    const employee = await employeeManagementModel
      .findOne({
        _id: id,
        staff_type: serviceProviderType._id,
        is_active: true,
      })
      .populate("staff_type")
      .populate("community_id");

    if (!employee) {
      return res.json({
        Status: "Failure",
        Message: "Service provider not found",
        Data: [],
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: "Service provider details fetched successfully",
      Data: employee,
      Code: 200,
    });
  } catch (error) {
    console.error(error);
    return res.json({
      Status: "Failure",
      Message: error.message || "Server Error",
      Data: [],
      Code: 500,
    });
  }
});

module.exports = router;
