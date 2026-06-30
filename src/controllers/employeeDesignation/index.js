const express = require("express");
const router = express.Router();

const EmployeeDesignation = require("../../model/employeeDesignation");
const { default: mongoose } = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;

// Create
router.post("/create", async (req, res) => {
  try {
    const data = await EmployeeDesignation.create(req.body);

    return res.json({
      Status: "Success",
      Message: "Employee Designation Created Successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read All
router.get("/list", async (req, res) => {
  try {
    const user_type = req.query.user_type;
    console.log("user_type", user_type);
    let data;
    if (user_type) {
      data = await EmployeeDesignation.find({
        user_type: new ObjectId(user_type),
        is_active: true,
      }).populate("user_type");
    } else {
      data = await EmployeeDesignation.find({ is_active: true }).populate(
        "user_type"
      );
    }
    console.log("data", data);
    return res.json({
      Status: "Success",
      Message: "Employee Designation Created Successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read One
exports.getDesignationById = async (req, res) => {
  try {
    const data = await EmployeeDesignation.findById(req.params.id).populate(
      "user_type"
    );
    if (!data)
      return res.json({
        Status: "Failed",
        Message: "Employee Designation Fetched Successfully",
        Data: {},
        Code: 200,
      });
    return res.json({
      Status: "Success",
      Message: "Employee Designation Fetched Successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
router.put("/update/:id", async (req, res) => {
  try {
    const data = await EmployeeDesignation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!data)
      return res.json({
        Status: "Failed",
        Message: "Employee Designation Fetched Successfully",
        Data: {},
        Code: 200,
      });
    return res.json({
      Status: "Success",
      Message: "Employee Designation updated Successfully",
      Data: data,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete
router.put("/delete/:id", async (req, res) => {
  try {
    const result = await EmployeeDesignation.findByIdAndUpdate(
      req.params.id,
      { is_active: false },
      { new: true }
    );
    return res.json({
      Status: "Success",
      Message: "Employee Designation deleted Successfully",
      Data: result,
      Code: 200,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
