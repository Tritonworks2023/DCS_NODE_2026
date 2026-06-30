const express = require("express");
const router = express.Router();

const outPersonsManagement = require("../../model/outPerson.model");
const { default: mongoose } = require("mongoose");

router.post("/create", async (req, res) => {
  try {
    const payload = req.body;

    const pool = new outPersonsManagement({
      ...payload,
    });
    const saved = await pool.save();
    return res.json({
      Status: "Success",
      Message: "Out Persons Created Successfully",
      Data: saved,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/mypeoples/:id", async (req, res) => {
  try {
    const objectId = new mongoose.Types.ObjectId(req.params.id);

    const event = await outPersonsManagement.aggregate([
      { $match: { assigned_to: objectId } },

     {
    $lookup: {
      from: "users",
      localField: "created_by",
      foreignField: "_id",
      as: "created_by_user",
    },
  },
  { $unwind: { path: "$created_by_user", preserveNullAndEmptyArrays: true } },

  // Lookup created_by → employee_managements
  {
    $lookup: {
      from: "employee_managements",
      localField: "created_by",
      foreignField: "_id",
      as: "created_by_emp",
    },
  },
  { $unwind: { path: "$created_by_emp", preserveNullAndEmptyArrays: true } },

  // Lookup assigned_to → users
  {
    $lookup: {
      from: "users",
      localField: "assigned_to",
      foreignField: "_id",
      as: "assigned_to_user",
    },
  },
  { $unwind: { path: "$assigned_to_user", preserveNullAndEmptyArrays: true } },

  // Lookup assigned_to → employee_managements
  {
    $lookup: {
      from: "employee_managements",
      localField: "assigned_to",
      foreignField: "_id",
      as: "assigned_to_emp",
    },
  },
  { $unwind: { path: "$assigned_to_emp", preserveNullAndEmptyArrays: true } },

  // Add created_by_name and assigned_by_name fields
  {
    $addFields: {
      created_by_name: {
        $cond: [
          { $ifNull: ["$created_by_user.resident_name", false] },
          "$created_by_user.resident_name",
          {
            $cond: [
              { $ifNull: ["$created_by_user.staff_name", false] },
              "$created_by_user.staff_name",
              "$created_by_emp.staff_name",
            ],
          },
        ],
      },
      assigned_by_name: {
        $cond: [
          { $ifNull: ["$assigned_to_user.resident_name", false] },
          "$assigned_to_user.resident_name",
          {
            $cond: [
              { $ifNull: ["$assigned_to_user.staff_name", false] },
              "$assigned_to_user.staff_name",
              "$assigned_to_emp.staff_name",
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
        Message: "Out Persons not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Out Persons fetched successfully",
      Data: event,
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

   const events = await outPersonsManagement.aggregate([
  { $match: matchConditions },
  { $sort: sort },

  // Lookup created_by → users
  {
    $lookup: {
      from: "users",
      localField: "created_by",
      foreignField: "_id",
      as: "created_by_user",
    },
  },
  { $unwind: { path: "$created_by_user", preserveNullAndEmptyArrays: true } },

  // Lookup created_by → employee_managements
  {
    $lookup: {
      from: "employee_managements",
      localField: "created_by",
      foreignField: "_id",
      as: "created_by_emp",
    },
  },
  { $unwind: { path: "$created_by_emp", preserveNullAndEmptyArrays: true } },

  // Lookup assigned_to → users
  {
    $lookup: {
      from: "users",
      localField: "assigned_to",
      foreignField: "_id",
      as: "assigned_to_user",
    },
  },
  { $unwind: { path: "$assigned_to_user", preserveNullAndEmptyArrays: true } },

  // Lookup assigned_to → employee_managements
  {
    $lookup: {
      from: "employee_managements",
      localField: "assigned_to",
      foreignField: "_id",
      as: "assigned_to_emp",
    },
  },
  { $unwind: { path: "$assigned_to_emp", preserveNullAndEmptyArrays: true } },

  // Add created_by_name and assigned_by_name fields
  {
    $addFields: {
      created_by_name: {
        $cond: [
          { $ifNull: ["$created_by_user.resident_name", false] },
          "$created_by_user.resident_name",
          {
            $cond: [
              { $ifNull: ["$created_by_user.staff_name", false] },
              "$created_by_user.staff_name",
              "$created_by_emp.staff_name",
            ],
          },
        ],
      },
      assigned_by_name: {
        $cond: [
          { $ifNull: ["$assigned_to_user.resident_name", false] },
          "$assigned_to_user.resident_name",
          {
            $cond: [
              { $ifNull: ["$assigned_to_user.staff_name", false] },
              "$assigned_to_user.staff_name",
              "$assigned_to_emp.staff_name",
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
      Message: "Out Persons fetched successfully",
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

    const event = await outPersonsManagement.aggregate([
      { $match: { _id: objectId } },

     {
    $lookup: {
      from: "users",
      localField: "created_by",
      foreignField: "_id",
      as: "created_by_user",
    },
  },
  { $unwind: { path: "$created_by_user", preserveNullAndEmptyArrays: true } },

  // Lookup created_by → employee_managements
  {
    $lookup: {
      from: "employee_managements",
      localField: "created_by",
      foreignField: "_id",
      as: "created_by_emp",
    },
  },
  { $unwind: { path: "$created_by_emp", preserveNullAndEmptyArrays: true } },

  // Lookup assigned_to → users
  {
    $lookup: {
      from: "users",
      localField: "assigned_to",
      foreignField: "_id",
      as: "assigned_to_user",
    },
  },
  { $unwind: { path: "$assigned_to_user", preserveNullAndEmptyArrays: true } },

  // Lookup assigned_to → employee_managements
  {
    $lookup: {
      from: "employee_managements",
      localField: "assigned_to",
      foreignField: "_id",
      as: "assigned_to_emp",
    },
  },
  { $unwind: { path: "$assigned_to_emp", preserveNullAndEmptyArrays: true } },

  // Add created_by_name and assigned_by_name fields
  {
    $addFields: {
      created_by_name: {
        $cond: [
          { $ifNull: ["$created_by_user.resident_name", false] },
          "$created_by_user.resident_name",
          {
            $cond: [
              { $ifNull: ["$created_by_user.staff_name", false] },
              "$created_by_user.staff_name",
              "$created_by_emp.staff_name",
            ],
          },
        ],
      },
      assigned_by_name: {
        $cond: [
          { $ifNull: ["$assigned_to_user.resident_name", false] },
          "$assigned_to_user.resident_name",
          {
            $cond: [
              { $ifNull: ["$assigned_to_user.staff_name", false] },
              "$assigned_to_user.staff_name",
              "$assigned_to_emp.staff_name",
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
        Message: "Out Persons not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Out Persons fetched successfully",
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


router.put("/mypeople/approval/:id", async (req, res) => {
  try {
    const { assigned_to } = req.body;
    const objectId = new mongoose.Types.ObjectId(req.params.id);
    const assignedToId = new mongoose.Types.ObjectId(assigned_to);

    // Find the document by both _id and assigned_to
    const existingRecord = await outPersonsManagement.findOne({
      _id: objectId,
      assigned_to: assignedToId,
    });

    if (!existingRecord) {
      return res.status(404).json({
        Status: "Failed",
        Message: "No matching Out Person found with the provided ID and assigned_to",
        Data: {},
        Code: 404,
      });
    }

    // Proceed to update (you can update any fields you need here)
    const updateFields = { ...req.body };
    if (updateFields.assigned_to) {
      updateFields.assigned_to = assignedToId; // ensure it's ObjectId
    }

    const updatedRecord = await outPersonsManagement.findByIdAndUpdate(
      objectId,
      { $set: updateFields },
      { new: true }
    );

    res.json({
      Status: "Success",
      Message: "Out Person updated successfully",
      Data: updatedRecord,
      Code: 200,
    });

  } catch (err) {
    res.status(400).json({
      Status: "Failed",
      Message: err.message,
      Data: {},
      Code: 400,
    });
  }
});




router.put("/update/:id", async (req, res) => {
  try {
    const updateFields = req.body;

    const updatedEvent = await outPersonsManagement.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true } // return the updated document
    );

    if (!updatedEvent) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Out Persons not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Out Persons updated successfully",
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
    const updated = await outPersonsManagement.findByIdAndUpdate(
      req.params.id,
      { is_active: false },
      { new: true } // Return the updated document
    );

    if (!updated) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Out Persons not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Out Persons deactivated successfully",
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



module.exports = router;
