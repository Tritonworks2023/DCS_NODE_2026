const express = require("express");
const router = express.Router();

const poolManagement = require("../../model/pool.model");
const { default: mongoose } = require("mongoose");

router.post("/create", async (req, res) => {
  try {
    const payload = req.body;

    if (
      !payload.question ||
      !Array.isArray(payload.index) ||
      payload.index.length === 0
    ) {
      return res.json({
        Status: "Failed",
        Message: "Invalid Payload",
        Data: {},
        Code: 400,
      });
    }

    const pool = new poolManagement({
      ...payload,
    });
    const saved = await pool.save();
    return res.json({
      Status: "Success",
      Message: "Pool Created Successfully",
      Data: saved,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// router.get("/list", async (req, res) => {
//   try {
//     const { searchKey, skip, limit, sortkey, sortOrder, community_id } =
//       req.query;

//     const sort = {
//       [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1,
//     };

//     const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");
//     // const matchConditions = { is_active: true };
//     const matchConditions = {
//       is_active: true,
//       ...(community_id && {
//         community_id: new mongoose.Types.ObjectId(community_id),
//       }),
//     };

//     if (searchKey) {
//       matchConditions.$or = [
//         { client_name: searchRegex },
//         // Add more searchable fields here if needed
//       ];
//     }
//     //  if (client_id) {
//     //   matchConditions._id = new mongoose.Types.ObjectId(client_id);
//     // }

//     const polls = await poolManagement.aggregate([
//       { $match: matchConditions },
//       { $sort: sort },

//       {
//         $lookup: {
//           from: "users",
//           localField: "created_by",
//           foreignField: "_id",
//           as: "creator_user",
//         },
//       },
//       {
//         $unwind: {
//           path: "$creator_user",
//           preserveNullAndEmptyArrays: true,
//         },
//       },

//       // Lookup fallback from employee_management
//       {
//         $lookup: {
//           from: "employee_managements",
//           localField: "created_by",
//           foreignField: "_id",
//           as: "creator_emp",
//         },
//       },
//       {
//         $unwind: {
//           path: "$creator_emp",
//           preserveNullAndEmptyArrays: true,
//         },
//       },

//       // Set created_by_name using either resident_name, staff_name or employee.staff_name
//       {
//         $addFields: {
//           created_by_name: {
//             $cond: [
//               { $ifNull: ["$creator_user.resident_name", false] },
//               "$creator_user.resident_name",
//               {
//                 $cond: [
//                   { $ifNull: ["$creator_user.staff_name", false] },
//                   "$creator_user.staff_name",
//                   "$creator_emp.staff_name",
//                 ],
//               },
//             ],
//           },
//         },
//       },

//       // Unwind index options
//       { $unwind: { path: "$index", preserveNullAndEmptyArrays: true } },

//       // Lookup user info for each user_id in index
//       {
//         $lookup: {
//           from: "users",
//           let: { user_ids: "$index.user_ids" },
//           pipeline: [
//             { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
//             {
//               $project: {
//                 _id: 1,
//                 profile_image:1,
//                 user_name: {
//                   $cond: [
//                     { $ifNull: ["$resident_name", false] },
//                     "$resident_name",
//                     "$staff_name",
//                   ],
//                 },
//               },
//             },
//           ],
//           as: "user_info",
//         },
//       },

//       // Lookup fallback from employee_management for user_ids
//       {
//         $lookup: {
//           from: "employee_managements",
//           let: { user_ids: "$index.user_ids" },
//           pipeline: [
//             { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
//             {
//               $project: {
//                 _id: 1,
//                 user_name: "$staff_name",
//               },
//             },
//           ],
//           as: "user_fallback",
//         },
//       },

//       // Merge user_info and user_fallback
//       {
//         $addFields: {
//           "index.user_list": {
//             $concatArrays: ["$user_info", "$user_fallback"],
//           },
//         },
//       },

//       // Group back the poll
//       {
//         $group: {
//           _id: "$_id",
//           community_id: { $first: "$community_id" },
//           question: { $first: "$question" },
//           select_type: { $first: "$select_type" },
//           created_by: { $first: "$created_by" },
//           created_by_name: { $first: "$created_by_name" },
//           created_at: { $first: "$created_at" },
//           updatedAt: { $first: "$updatedAt" },
//           createdAt: { $first: "$createdAt" },
//           __v: { $first: "$__v" },
//           index: {
//             $push: {
//               _id: "$index._id",
//               option: "$index.option",
//               count: "$index.count",
//               user_ids: "$index.user_ids",
//               user_list: "$index.user_list",
//             },
//           },
//         },
//       },
//       {
//         $facet: {
//           pagination: [{ $count: "totalCount" }],
//           data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
//         },
//       },
//     ]);

//     res.json({
//       Status: "Success",
//       Message: "Polls fetched successfully",
//       Data: polls,
//       Code: 200,
//     });
//   } catch (err) {
//     res.status(500).json({
//       Status: "Failed",
//       Message: err.message,
//       Data: {},
//       Code: 500,
//     });
//   }
// });

router.get("/list", async (req, res) => {
  try {
    const { searchKey, skip, limit, sortkey, sortOrder, community_id } =
      req.query;

    const sort = {
      [sortkey || "createdAt"]: !sortOrder || sortOrder === "DESC" ? -1 : 1,
    };

    const searchRegex = new RegExp(["^.*", searchKey, ".*$"].join(""), "i");

    const matchConditions = {
      is_active: true,
      ...(community_id && {
        community_id: new mongoose.Types.ObjectId(community_id),
      }),
    };

    if (searchKey) {
      matchConditions.$or = [
        { client_name: searchRegex },
        // Add more searchable fields here if needed
      ];
    }

    const polls = await poolManagement.aggregate([
      { $match: matchConditions },
      { $sort: sort },

      // Lookup creator from users
      {
        $lookup: {
          from: "users",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_user",
        },
      },
      {
        $unwind: {
          path: "$creator_user",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Lookup creator fallback from employee_managements
      {
        $lookup: {
          from: "employee_managements",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_emp",
        },
      },
      {
        $unwind: {
          path: "$creator_emp",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Set creator name and profile image
      {
        $addFields: {
          created_by_name: {
            $cond: [
              { $ifNull: ["$creator_user.resident_name", false] },
              "$creator_user.resident_name",
              {
                $cond: [
                  { $ifNull: ["$creator_user.staff_name", false] },
                  "$creator_user.staff_name",
                  "$creator_emp.staff_name",
                ],
              },
            ],
          },
          created_by_profile_image: {
            $ifNull: [
              {
                $cond: [
                  { $ifNull: ["$creator_user.profile_image", false] },
                  "$creator_user.profile_image",
                  "$creator_emp.profile_image",
                ],
              },
              "",
            ],
          },
        },
      },

      // Unwind index array
      { $unwind: { path: "$index", preserveNullAndEmptyArrays: true } },

      // Lookup user info from users
      {
        $lookup: {
          from: "users",
          let: { user_ids: "$index.user_ids" },
          pipeline: [
            { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
            {
              $project: {
                _id: 1,
                profile_image: 1,
                user_name: {
                  $cond: [
                    { $ifNull: ["$resident_name", false] },
                    "$resident_name",
                    "$staff_name",
                  ],
                },
              },
            },
          ],
          as: "user_info",
        },
      },

      // Lookup fallback from employee_managements
      {
        $lookup: {
          from: "employee_managements",
          let: { user_ids: "$index.user_ids" },
          pipeline: [
            { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
            {
              $project: {
                _id: 1,
                user_name: "$staff_name",
                profile_image: 1,
              },
            },
          ],
          as: "user_fallback",
        },
      },

      // Merge user_info and fallback
      {
        $addFields: {
          "index.user_list": {
            $concatArrays: ["$user_info", "$user_fallback"],
          },
        },
      },

      // Group all back
      {
        $group: {
          _id: "$_id",
          community_id: { $first: "$community_id" },
          question: { $first: "$question" },
          select_type: { $first: "$select_type" },
          created_by: { $first: "$created_by" },
          created_by_name: { $first: "$created_by_name" },
          created_by_profile_image: { $first: "$created_by_profile_image" },
          created_at: { $first: "$created_at" },
          updatedAt: { $first: "$updatedAt" },
          createdAt: { $first: "$createdAt" },
          __v: { $first: "$__v" },
          index: {
            $push: {
              _id: "$index._id",
              option: "$index.option",
              count: "$index.count",
              user_ids: "$index.user_ids",
              user_list: "$index.user_list",
            },
          },
        },
      },

      // Pagination
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 10 }],
        },
      },
    ]);

    res.json({
      Status: "Success",
      Message: "Polls fetched successfully",
      Data: polls,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({
      Status: "Failed",
      Message: err.message,
      Data: {},
      Code: 500,
    });
  }
});

// router.get("/getbyuser", async (req, res) => {
//   try {
//     const { user_id, community_id, poll_id } = req.query;
//     console.log("req.query", req.query);

//     if (!user_id || !community_id || !poll_id) {
//       return res.status(400).json({
//         Status: "Failed",
//         Message: "Missing required query parameters",
//         Code: 400,
//       });
//     }

//     const objectUserId = new mongoose.Types.ObjectId(user_id);
//     const objectCommunityId = new mongoose.Types.ObjectId(community_id);
//     const objectPollId = new mongoose.Types.ObjectId(poll_id);

//     const result = await poolManagement.aggregate([
//       {
//         $match: {
//           _id: objectPollId,
//           community_id: objectCommunityId,
//           is_active: true,
//         },
//       },

//       // Filter only options where the user_id is in index.user_ids
//       { $unwind: "$index" },
//       {
//         $match: {
//           "index.user_ids": objectUserId,
//         },
//       },

//       // Optional: fetch user names
//       {
//         $lookup: {
//           from: "users",
//           let: { user_ids: "$index.user_ids" },
//           pipeline: [
//             {
//               $match: {
//                 $expr: { $in: ["$_id", "$$user_ids"] },
//               },
//             },
//             {
//               $project: {
//                 _id: 1,
//                 user_name: {
//                   $cond: [
//                     { $ifNull: ["$resident_name", false] },
//                     "$resident_name",
//                     "$staff_name",
//                   ],
//                 },
//               },
//             },
//           ],
//           as: "user_info",
//         },
//       },

//       {
//         $lookup: {
//           from: "employee_managements",
//           let: { user_ids: "$index.user_ids" },
//           pipeline: [
//             {
//               $match: {
//                 $expr: { $in: ["$_id", "$$user_ids"] },
//               },
//             },
//             {
//               $project: {
//                 _id: 1,
//                 user_name: "$staff_name",
//               },
//             },
//           ],
//           as: "user_fallback",
//         },
//       },

//       {
//         $addFields: {
//           "index.user_list": {
//             $concatArrays: ["$user_info", "$user_fallback"],
//           },
//         },
//       },

//       {
//         $group: {
//           _id: "$_id",
//           question: { $first: "$question" },
//           select_type: { $first: "$select_type" },
//           community_id: { $first: "$community_id" },
//           created_by: { $first: "$created_by" },
//           created_at: { $first: "$created_at" },
//           updatedAt: { $first: "$updatedAt" },
//           createdAt: { $first: "$createdAt" },
//           __v: { $first: "$__v" },
//           index: {
//             $push: {
//               _id: "$index._id",
//               option: "$index.option",
//               count: "$index.count",
//               user_ids: "$index.user_ids",
//               user_list: "$index.user_list",
//             },
//           },
//         },
//       },
//     ]);

//     if (!result.length) {
//       return res.status(404).json({
//         Status: "Failed",
//         Message: "No poll found for user",
//         Data: {},
//         Code: 404,
//       });
//     }

//     res.json({
//       Status: "Success",
//       Message: "Poll fetched for user",
//       Data: result[0],
//       Code: 200,
//     });
//   } catch (err) {
//     console.log("err", err);
//     res.status(500).json({
//       Status: "Failed",
//       Message: err.message,
//       Data: {},
//       Code: 500,
//     });
//   }
// });

router.get("/getbyuser", async (req, res) => {
  try {
    const { user_id, community_id, poll_id } = req.query;

    if (!user_id || !community_id || !poll_id) {
      return res.status(400).json({
        Status: "Failed",
        Message: "Missing required query parameters",
        Code: 400,
      });
    }

    const objectUserId = new mongoose.Types.ObjectId(user_id);
    const objectCommunityId = new mongoose.Types.ObjectId(community_id);
    const objectPollId = new mongoose.Types.ObjectId(poll_id);

    const result = await poolManagement.aggregate([
      {
        $match: {
          _id: objectPollId,
          community_id: objectCommunityId,
          is_active: true,
        },
      },

      // Lookup creator from users
      {
        $lookup: {
          from: "users",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_user",
        },
      },
      {
        $unwind: {
          path: "$creator_user",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Lookup creator fallback from employee_managements
      {
        $lookup: {
          from: "employee_managements",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_emp",
        },
      },
      {
        $unwind: {
          path: "$creator_emp",
          preserveNullAndEmptyArrays: true,
        },
      },

      // Add created_by_name and profile_image
      {
        $addFields: {
          created_by_name: {
            $cond: [
              { $ifNull: ["$creator_user.resident_name", false] },
              "$creator_user.resident_name",
              {
                $cond: [
                  { $ifNull: ["$creator_user.staff_name", false] },
                  "$creator_user.staff_name",
                  "$creator_emp.staff_name",
                ],
              },
            ],
          },
          created_by_profile_image: {
            $ifNull: [
              {
                $cond: [
                  { $ifNull: ["$creator_user.profile_image", false] },
                  "$creator_user.profile_image",
                  "$creator_emp.profile_image",
                ],
              },
              "",
            ],
          },
        },
      },

      // Unwind poll options
      { $unwind: "$index" },

      // Filter only the option(s) where the user has voted
      {
        $match: {
          "index.user_ids": objectUserId,
        },
      },

      // Lookup user info from users
      {
        $lookup: {
          from: "users",
          let: { user_ids: "$index.user_ids" },
          pipeline: [
            {
              $match: {
                $expr: { $in: ["$_id", "$$user_ids"] },
              },
            },
            {
              $project: {
                _id: 1,
                profile_image: 1,
                user_name: {
                  $cond: [
                    { $ifNull: ["$resident_name", false] },
                    "$resident_name",
                    "$staff_name",
                  ],
                },
              },
            },
          ],
          as: "user_info",
        },
      },

      // Lookup fallback from employee_managements
      {
        $lookup: {
          from: "employee_managements",
          let: { user_ids: "$index.user_ids" },
          pipeline: [
            {
              $match: {
                $expr: { $in: ["$_id", "$$user_ids"] },
              },
            },
            {
              $project: {
                _id: 1,
                user_name: "$staff_name",
                profile_image: { $ifNull: ["$profile_image", ""] },
              },
            },
          ],
          as: "user_fallback",
        },
      },

      // Merge user_info and fallback
      {
        $addFields: {
          "index.user_list": {
            $concatArrays: ["$user_info", "$user_fallback"],
          },
        },
      },

      // Group result back into poll object
      {
        $group: {
          _id: "$_id",
          question: { $first: "$question" },
          select_type: { $first: "$select_type" },
          community_id: { $first: "$community_id" },
          created_by: { $first: "$created_by" },
          created_by_name: { $first: "$created_by_name" },
          created_by_profile_image: { $first: "$created_by_profile_image" },
          created_at: { $first: "$created_at" },
          updatedAt: { $first: "$updatedAt" },
          createdAt: { $first: "$createdAt" },
          __v: { $first: "$__v" },
          index: {
            $push: {
              _id: "$index._id",
              option: "$index.option",
              count: "$index.count",
              user_ids: "$index.user_ids",
              user_list: "$index.user_list",
            },
          },
        },
      },
    ]);

    if (!result.length) {
      return res.status(404).json({
        Status: "Failed",
        Message: "No poll found for user",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Poll fetched for user",
      Data: result[0],
      Code: 200,
    });
  } catch (err) {
    console.error("Error fetching poll by user:", err);
    res.status(500).json({
      Status: "Failed",
      Message: err.message,
      Data: {},
      Code: 500,
    });
  }
});

// router.get("/:id", async (req, res) => {
//   try {
//     const objectId = new mongoose.Types.ObjectId(req.params.id);

//     const polls = await poolManagement.aggregate([
//       { $match: { _id: objectId } }, // Match by poll ID

//       // Lookup creator from users
//       {
//         $lookup: {
//           from: "users",
//           localField: "created_by",
//           foreignField: "_id",
//           as: "creator_user",
//         },
//       },
//       {
//         $unwind: {
//           path: "$creator_user",
//           preserveNullAndEmptyArrays: true,
//         },
//       },

//       // Lookup fallback from employee_management
//       {
//         $lookup: {
//           from: "employee_managements",
//           localField: "created_by",
//           foreignField: "_id",
//           as: "creator_emp",
//         },
//       },
//       {
//         $unwind: {
//           path: "$creator_emp",
//           preserveNullAndEmptyArrays: true,
//         },
//       },

//       // Set created_by_name
//       {
//         $addFields: {
//           created_by_name: {
//             $cond: [
//               { $ifNull: ["$creator_user.resident_name", false] },
//               "$creator_user.resident_name",
//               {
//                 $cond: [
//                   { $ifNull: ["$creator_user.staff_name", false] },
//                   "$creator_user.staff_name",
//                   "$creator_emp.staff_name",
//                 ],
//               },
//             ],
//           },
//         },
//       },

//       // Unwind index options
//       { $unwind: { path: "$index", preserveNullAndEmptyArrays: true } },

//       // Lookup user info for each user_id in index
//       {
//         $lookup: {
//           from: "users",
//           let: { user_ids: "$index.user_ids" },
//           pipeline: [
//             { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
//             {
//               $project: {
//                 _id: 1,
//                 user_name: {
//                   $cond: [
//                     { $ifNull: ["$resident_name", false] },
//                     "$resident_name",
//                     "$staff_name",
//                   ],
//                 },
//               },
//             },
//           ],
//           as: "user_info",
//         },
//       },

//       // Lookup fallback from employee_management for user_ids
//       {
//         $lookup: {
//           from: "employee_managements",
//           let: { user_ids: "$index.user_ids" },
//           pipeline: [
//             { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
//             {
//               $project: {
//                 _id: 1,
//                 user_name: "$staff_name",
//               },
//             },
//           ],
//           as: "user_fallback",
//         },
//       },

//       // Merge user_info and fallback
//       {
//         $addFields: {
//           "index.user_list": {
//             $concatArrays: ["$user_info", "$user_fallback"],
//           },
//         },
//       },

//       // Group back the full poll with indexes
//       {
//         $group: {
//           _id: "$_id",
//           question: { $first: "$question" },
//           select_type: { $first: "$select_type" },
//           community_id: { $first: "$community_id" },
//           created_by: { $first: "$created_by" },
//           created_by_name: { $first: "$created_by_name" },
//           created_at: { $first: "$created_at" },
//           updatedAt: { $first: "$updatedAt" },
//           createdAt: { $first: "$createdAt" },
//           __v: { $first: "$__v" },
//           index: {
//             $push: {
//               _id: "$index._id",
//               option: "$index.option",
//               count: "$index.count",
//               user_ids: "$index.user_ids",
//               user_list: "$index.user_list",
//             },
//           },
//         },
//       },
//     ]);

//     if (!polls.length) {
//       return res.status(404).json({
//         Status: "Failed",
//         Message: "Poll not found",
//         Data: {},
//         Code: 404,
//       });
//     }

//     res.json({
//       Status: "Success",
//       Message: "Poll fetched successfully",
//       Data: polls[0], // return only the matched poll
//       Code: 200,
//     });
//   } catch (err) {
//     res.status(500).json({
//       Status: "Failed",
//       Message: err.message,
//       Data: {},
//       Code: 500,
//     });
//   }
// });

router.get("/:id", async (req, res) => {
  try {
    const objectId = new mongoose.Types.ObjectId(req.params.id);

    const polls = await poolManagement.aggregate([
      { $match: { _id: objectId } },

      // Lookup creator
      {
        $lookup: {
          from: "users",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_user",
        },
      },
      {
        $unwind: {
          path: "$creator_user",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "employee_managements",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_emp",
        },
      },
      {
        $unwind: {
          path: "$creator_emp",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $addFields: {
          created_by_name: {
            $cond: [
              { $ifNull: ["$creator_user.resident_name", false] },
              "$creator_user.resident_name",
              {
                $cond: [
                  { $ifNull: ["$creator_user.staff_name", false] },
                  "$creator_user.staff_name",
                  "$creator_emp.staff_name",
                ],
              },
            ],
          },
          created_by_profile_image: {
            $ifNull: [
              {
                $cond: [
                  { $ifNull: ["$creator_user.profile_image", false] },
                  "$creator_user.profile_image",
                  "$creator_emp.profile_image",
                ],
              },
              "",
            ],
          },
        },
      },

      // Unwind and resolve user names + profile images in options
      { $unwind: { path: "$index", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "users",
          let: { user_ids: "$index.user_ids" },
          pipeline: [
            { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
            {
              $project: {
                _id: 1,
                profile_image: { $ifNull: ["$profile_image", ""] },
                user_name: {
                  $cond: [
                    { $ifNull: ["$resident_name", false] },
                    "$resident_name",
                    "$staff_name",
                  ],
                },
              },
            },
          ],
          as: "user_info",
        },
      },
      {
        $lookup: {
          from: "employee_managements",
          let: { user_ids: "$index.user_ids" },
          pipeline: [
            { $match: { $expr: { $in: ["$_id", "$$user_ids"] } } },
            {
              $project: {
                _id: 1,
                user_name: "$staff_name",
                profile_image: { $ifNull: ["$profile_image", ""] },
              },
            },
          ],
          as: "user_fallback",
        },
      },
      {
        $addFields: {
          "index.user_list": {
            $concatArrays: ["$user_info", "$user_fallback"],
          },
        },
      },

      // Group poll data back
      {
        $group: {
          _id: "$_id",
          question: { $first: "$question" },
          select_type: { $first: "$select_type" },
          community_id: { $first: "$community_id" },
          created_by: { $first: "$created_by" },
          created_by_name: { $first: "$created_by_name" },
          created_by_profile_image: { $first: "$created_by_profile_image" },
          created_at: { $first: "$created_at" },
          updatedAt: { $first: "$updatedAt" },
          createdAt: { $first: "$createdAt" },
          __v: { $first: "$__v" },
          index: {
            $push: {
              _id: "$index._id",
              option: "$index.option",
              count: "$index.count",
              user_ids: "$index.user_ids",
              user_list: "$index.user_list",
            },
          },
        },
      },

      // Lookup tenant users in same community
      {
        $lookup: {
          from: "users",
          let: { communityId: "$community_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$community_id", "$$communityId"] },
                    { $eq: ["$is_active", true] },
                  ],
                },
              },
            },
            {
              $lookup: {
                from: "user_types",
                localField: "user_type",
                foreignField: "_id",
                as: "user_type_info",
              },
            },
            { $unwind: "$user_type_info" },
            {
              $match: {
                $expr: {
                  $eq: ["$user_type_info.user_type", "TENANT"],
                },
              },
            },
          ],
          as: "tenant_users",
        },
      },
      {
        $addFields: {
          total_users: { $size: "$tenant_users" },
        },
      },
      {
        $project: {
          tenant_users: 0,
        },
      },
    ]);

    if (!polls.length) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Poll not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Poll fetched successfully",
      Data: polls[0],
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({
      Status: "Failed",
      Message: err.message,
      Data: {},
      Code: 500,
    });
  }
});

// 🔴 Delete Notice
router.post("/delete/:id", async (req, res) => {
  try {
    const updated = await poolManagement.findByIdAndUpdate(
      req.params.id,
      { is_active: false },
      { new: true } // Return the updated document
    );

    if (!updated) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Poll not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Poll deactivated successfully",
      Data: updated,
      Code: 200,
    });
  } catch (err) {
    res.status(400).json({
      Status: "Failed",
      Message: "Update failed",
      Data: {},
      Code: 400,
    });
  }
});

// POST /pool/:id/vote
router.post("/vote/:id", async (req, res) => {
  try {
    const { user_id, selected_options } = req.body;

    if (!user_id || !Array.isArray(selected_options)) {
      return res.json({
        Status: "Failed",
        Message: "Invalid Vote Data",
        Data: {},
        Code: 400,
      });
    }

    const pool = await poolManagement.findById(req.params.id);
    if (!pool) {
      return res.json({
        Status: "Failed",
        Message: "Poll not Found",
        Data: {},
        Code: 404,
      });
    }

    const isMultiple = pool.select_type === "multiple";

    if (!isMultiple && selected_options.length > 1) {
      return res.json({
        Status: "Failed",
        Message: "Single-select poll allows only one vote.",
        Data: {},
        Code: 400,
      });
    }

    // ✅ Step 1: Remove existing votes
    pool.index = pool.index.map((opt) => {
      const userIndex = opt.user_ids.findIndex(
        (id) => id.toString() === user_id
      );
      if (userIndex !== -1) {
        opt.user_ids.splice(userIndex, 1);
        opt.count = Math.max(0, opt.count - 1);
      }
      return opt;
    });

    // ✅ Step 2: Add new votes using _id match
    if (selected_options.length > 0) {
      pool.index = pool.index.map((opt) => {
        if (selected_options.includes(opt._id.toString())) {
          opt.user_ids.push(new mongoose.Types.ObjectId(user_id));
          opt.count += 1;
        }
        return opt;
      });
    }

    await pool.save();

    return res.json({
      Status: "Success",
      Message:
        selected_options.length === 0
          ? "Vote removed successfully"
          : "Vote updated successfully",
      Data: pool,
      Code: 200,
    });
  } catch (err) {
    return res.status(500).json({
      Status: "Failed",
      Message: err.message,
      Data: {},
      Code: 500,
    });
  }
});

module.exports = router;
