const express = require("express");
const router = express.Router();

const visitorRoleModel = require("../../model/visitor_role.model");
const { default: mongoose } = require("mongoose");

// ➕ Create visitor role
router.post("/create", async (req, res) => {
  try {
    const { community_id, visitor_role } = req.body;

    if (!community_id || !visitor_role) {
      return res.status(400).json({
        Status: "Failure",
        Message: "community_id and visitor_role are required",
        Code: 400,
      });
    }

    const newRole = await visitorRoleModel.create({
      community_id,
      visitor_role,
    });

    res.status(201).json({
      Status: "Success",
      Message: "Visitor role created successfully",
      Data: newRole,
      Code: 201,
    });
  } catch (err) {
    console.error("Error creating visitor role:", err);
    res.status(500).json({
      Status: "Failure",
      Message: "Internal Server Error",
      Data: {},
      Code: 500,
    });
  }
});

// 📃 Get all visitor roles (with optional community_id filter)
router.get("/list", async (req, res) => {
  try {
    // const filter = { is_active: true };
    // if (req.query.community_id) {
    //   filter.community_id = req.query.community_id;
    // }
    // if (req.query.visitor_category) {
    //   filter.visitor_category = req.query.visitor_category;
    // }

    // console.log(filter, "============ filter");

    // const roles = await visitorRoleModel.find(filter).sort({ createdAt: -1 });
    const roles = await visitorRoleModel.aggregate([
      {
        $match: req.query.community_id
          ? {
              community_id: new mongoose.Types.ObjectId(req.query.community_id),
              is_active: true,
            }
          : { is_active: true },
      },
      {
        $match: req.query.visitor_category
          ? {
              visitor_category: new mongoose.Types.ObjectId(
                req.query.visitor_category
              ),
              is_active: true,
            }
          : { is_active: true },
      }, // Apply filter
      // {
      //   $group: {
      //     _id: "$visitor_role", // Group by visitor_role
      //     doc: { $first: "$$ROOT" }, // Take the first full document for each unique role
      //   },
      // },
      // { $replaceRoot: { newRoot: "$doc" } }, // Flatten result
      { $sort: { createdAt: -1 } }, // Optional sort
    ]);

    res.json({
      Status: "Success",
      Message: "Visitor role list fetched",
      Data: roles,
      Code: 200,
    });
  } catch (err) {
    console.error("Error fetching visitor roles:", err);
    res.status(500).json({
      Status: "Failure",
      Message: "Internal Server Error",
      Data: [],
      Code: 500,
    });
  }
});

// ✏️ Update visitor role by ID
router.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { visitor_role } = req.body;

    const updatedRole = await visitorRoleModel.findByIdAndUpdate(
      id,
      { visitor_role },
      { new: true }
    );

    if (!updatedRole) {
      return res.status(404).json({
        Status: "Failure",
        Message: "Visitor role not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Visitor role updated successfully",
      Data: updatedRole,
      Code: 200,
    });
  } catch (err) {
    console.error("Error updating visitor role:", err);
    res.status(500).json({
      Status: "Failure",
      Message: "Internal Server Error",
      Data: {},
      Code: 500,
    });
  }
});

// ❌ Soft delete visitor role
router.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedRole = await visitorRoleModel.findByIdAndUpdate(
      id,
      { is_active: false },
      { new: true }
    );

    if (!deletedRole) {
      return res.status(404).json({
        Status: "Failure",
        Message: "Visitor role not found",
        Data: {},
        Code: 404,
      });
    }

    res.json({
      Status: "Success",
      Message: "Visitor role deleted (soft) successfully",
      Data: deletedRole,
      Code: 200,
    });
  } catch (err) {
    console.error("Error deleting visitor role:", err);
    res.status(500).json({
      Status: "Failure",
      Message: "Internal Server Error",
      Data: {},
      Code: 500,
    });
  }
});

module.exports = router;
