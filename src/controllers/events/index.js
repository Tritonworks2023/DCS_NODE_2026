const express = require("express");
const router = express.Router();

const eventsManagement = require("../../model/events.model");
const { default: mongoose } = require("mongoose");

router.post("/create", async (req, res) => {
  try {
    const payload = req.body;

    // if (
    //   !payload.question ||
    //   !Array.isArray(payload.index) ||
    //   payload.index.length === 0
    // ) {
    //   return res.json({
    //     Status: "Failed",
    //     Message: "Invalid Payload",
    //     Data: {},
    //     Code: 400,
    //   });
    // }

    const pool = new eventsManagement({
      ...payload,
    });
    const saved = await pool.save();
    return res.json({
      Status: "Success",
      Message: "Events Created Successfully",
      Data: saved,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/event-types", (req, res) => {
  try {
    console;
    const eventTypes = [
      "MEETING",
      "FESTIVAL",
      "MAINTENANCE",
      "EMERGENCY",
      "SPORTS",
      "GENERAL_NOTICE",
      "WELFARE",
      "KIDS_EVENT",
      "CLEANING_DRIVE",
      "SOCIAL",
    ];

    res.json({
      Status: "Success",
      Message: "Event types fetched successfully",
      Data: eventTypes,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({
      Status: "Failed",
      Message: err.message,
      Data: [],
      Code: 500,
    });
  }
});

router.get("/list", async (req, res) => {
  try {
    const {
      searchKey,
      skip = 0,
      limit = 10,
      sortkey,
      sortOrder,
      community_id,
    } = req.query;

    const sort = {
      [sortkey || "createdAt"]: sortOrder === "ASC" ? 1 : -1,
    };

    const searchRegex = searchKey ? new RegExp(searchKey, "i") : null;

    const matchConditions = {
      is_active: true,
      ...(community_id && {
        community_id: new mongoose.Types.ObjectId(community_id),
      }),
      ...(searchRegex && { eventTitle: searchRegex }),
    };

    const events = await eventsManagement.aggregate([
      { $match: matchConditions },
      { $sort: sort },

      // Get creator name (from users or employee_managements)
      {
        $lookup: {
          from: "users",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_user",
        },
      },
      { $unwind: { path: "$creator_user", preserveNullAndEmptyArrays: true } },

      {
        $lookup: {
          from: "employee_managements",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_emp",
        },
      },
      { $unwind: { path: "$creator_emp", preserveNullAndEmptyArrays: true } },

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
        },
      },

      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [{ $skip: Number(skip) }, { $limit: Number(limit) }],
        },
      },
    ]);

    res.json({
      Status: "Success",
      Message: "Events fetched successfully",
      Data: events,
      Code: 200,
    });
  } catch (err) {
    console.error("Error fetching events:", err);
    res.status(500).json({
      Status: "Failed",
      Message: err.message,
      Data: {},
      Code: 500,
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const objectId = new mongoose.Types.ObjectId(req.params.id);

    const event = await eventsManagement.aggregate([
      { $match: { _id: objectId } },

      // Lookup creator from users
      {
        $lookup: {
          from: "users",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_user",
        },
      },
      { $unwind: { path: "$creator_user", preserveNullAndEmptyArrays: true } },

      // Fallback to employee_managements
      {
        $lookup: {
          from: "employee_managements",
          localField: "created_by",
          foreignField: "_id",
          as: "creator_emp",
        },
      },
      { $unwind: { path: "$creator_emp", preserveNullAndEmptyArrays: true } },

      // Compute created_by_name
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
        },
      },
    ]);

    if (!event.length) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Event not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Event fetched successfully",
      Data: event[0],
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

router.put("/update/:id", async (req, res) => {
  try {
    const updateFields = req.body;

    const updatedEvent = await eventsManagement.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true } // return the updated document
    );

    if (!updatedEvent) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Event not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Event updated successfully",
      Data: updatedEvent,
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

// 🔴 Delete Notice
router.put("/delete/:id", async (req, res) => {
  try {
    const updated = await eventsManagement.findByIdAndUpdate(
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
// router.post("/vote/:id", async (req, res) => {
//   try {
//     const { user_id, selected_options } = req.body;

//     if (!user_id || !Array.isArray(selected_options)) {
//       return res.json({
//         Status: "Failed",
//         Message: "Invalid Vote Data",
//         Data: {},
//         Code: 400,
//       });
//     }

//     const pool = await poolManagement.findById(req.params.id);
//     if (!pool) {
//       return res.json({
//         Status: "Failed",
//         Message: "Poll not Found",
//         Data: {},
//         Code: 404,
//       });
//     }

//     const isMultiple = pool.select_type === "multiple";

//     if (!isMultiple && selected_options.length > 1) {
//       return res.json({
//         Status: "Failed",
//         Message: "Single-select poll allows only one vote.",
//         Data: {},
//         Code: 400,
//       });
//     }

//     // ✅ Step 1: Remove existing votes
//     pool.index = pool.index.map((opt) => {
//       const userIndex = opt.user_ids.findIndex(
//         (id) => id.toString() === user_id
//       );
//       if (userIndex !== -1) {
//         opt.user_ids.splice(userIndex, 1);
//         opt.count = Math.max(0, opt.count - 1);
//       }
//       return opt;
//     });

//     // ✅ Step 2: Add new votes using _id match
//     if (selected_options.length > 0) {
//       pool.index = pool.index.map((opt) => {
//         if (selected_options.includes(opt._id.toString())) {
//           opt.user_ids.push(new mongoose.Types.ObjectId(user_id));
//           opt.count += 1;
//         }
//         return opt;
//       });
//     }

//     await pool.save();

//     return res.json({
//       Status: "Success",
//       Message:
//         selected_options.length === 0
//           ? "Vote removed successfully"
//           : "Vote updated successfully",
//       Data: pool,
//       Code: 200,
//     });
//   } catch (err) {
//     return res.status(500).json({
//       Status: "Failed",
//       Message: err.message,
//       Data: {},
//       Code: 500,
//     });
//   }
// });

module.exports = router;
