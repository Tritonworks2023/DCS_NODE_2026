const model = require("../../../model/index");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const moment = require("moment");

const ticketList = async (payload) => {
  const {
    searchKey,
    skip,
    limit,
    sortkey = "createdAt",
    sortOrder = "DESC",
    status,
    community_id,
    assigned_to,
    raised_by,
    days,
    priority,
  } = payload;

  const sort = {
    [sortkey]: sortOrder === "DESC" ? -1 : 1,
  };

  const matchConditions = {};

  if (community_id) {
    matchConditions.community_id = new ObjectId(community_id);
  }

  if (raised_by) {
    matchConditions.raised_by = new ObjectId(raised_by);
  }

  if (assigned_to) {
    matchConditions.assigned_to = new ObjectId(assigned_to);
  }

  if (status) {
    matchConditions.status = status;
  }
  if (priority) {
    matchConditions.priority = priority;
  }
  if (days) {
    matchConditions.createdAt = {
      $gte: new Date(moment().subtract(Number(days), "days")),
    };
  }

  // handles for invalid open filter

  if (status === "open") {
    matchConditions.status = "Open";
  } else if (status === "close") {
    matchConditions.status = "Close";
  } else if (status === "in progress") {
    matchConditions.status = "In Progress";
  } else if (status === "waiting on customer") {
    matchConditions.status = "Waiting On Customer";
  } else if (status === "completed") {
    matchConditions.status = "Completed";
  } else if (status === "pending") {
    matchConditions.status = "Pending";
  }

  matchConditions.$or = [
    { is_active: true },
    { is_active: { $exists: false } },
  ];

  const searchRegex = searchKey ? new RegExp(`.*${searchKey}.*`, "i") : null;

  const searchMatch = searchRegex
    ? {
        $or: [
          { ticket_no: searchRegex },
          { ticket_heading: searchRegex },
          { "categoryInfo.type": searchRegex }, // Before $addFields
        ],
      }
    : {};

  console.log("matchConditions", matchConditions);

  const recordList = await model.ticketModel.aggregate([
    { $match: matchConditions },

    // Lookup and unwind
    {
      $lookup: {
        from: "categories",
        localField: "category",
        foreignField: "_id",
        as: "categoryInfo",
      },
    },
    {
      $lookup: {
        from: "flat_managements",
        localField: "flat_id",
        foreignField: "_id",
        as: "flat",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "raised_by",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $lookup: {
        from: "employee_managements",
        localField: "assigned_to",
        foreignField: "_id",
        as: "assignedUser",
      },
    },
    {
      $lookup: {
        from: "employee_managements",
        localField: "raised_by",
        foreignField: "_id",
        as: "employeeInfo",
      },
    },
    {
      $lookup: {
        from: "user_types",
        localField: "assigned_user_type",
        foreignField: "_id",
        as: "assignedUserType",
      },
    },

    { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
    { $unwind: { path: "$categoryInfo", preserveNullAndEmptyArrays: true } },
    { $unwind: { path: "$flat", preserveNullAndEmptyArrays: true } },
    { $unwind: { path: "$assignedUser", preserveNullAndEmptyArrays: true } },
    {
      $unwind: { path: "$assignedUserType", preserveNullAndEmptyArrays: true },
    },
    {
      $unwind: { path: "$employeeInfo", preserveNullAndEmptyArrays: true },
    },

    // Add readable fields
    {
      $addFields: {
        category_name: "$categoryInfo.type",
       
        terminology_name: "$flat.terminology_no",
        floor_no: Number("$flat.floor_no"),
        flat_no: "$flat.flat_no",
        assigned_user_name: "$assignedUser.staff_name",
        assigned_user_type_name: "$assignedUserType.user_type",
        raised_by_name: {
      $ifNull: [
        "$raised_by_name",
        {
          $ifNull: [
            "$user.resident_name",
            "$employeeInfo.staff_name",
          ],
        },
      ],
    },
        updated_by: {
          $cond: {
            if: { $eq: [{ $type: "$updated_by" }, "objectId"] },
            then: null,
            else: "$updated_by",
          },
        },
      },
    },

    // Apply search
    ...(searchKey ? [{ $match: searchMatch }] : []),

    // Sort
    { $sort: sort },

    // Clean up
    {
      $project: {
        user: 0,
        flat: 0,
        categoryInfo: 0,
        assignedUser: 0,
        assignedUserType: 0,
        employeeInfo: 0,
      },
    },

    // Pagination
    {
      $facet: {
        pagination: [{ $count: "totalCount" }],
        data: [{ $skip: Number(skip) || 0 }, { $limit: Number(limit) || 100 }],
      },
    },
  ]);

  return recordList;
};

module.exports = { ticketList };
