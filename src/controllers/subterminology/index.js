const express = require("express");
const router = express.Router();

const SubTerminology = require("../../model/subTerminology.model");
const { default: mongoose } = require("mongoose");
const {
  userTypeModel,
  employeeManagementModel,
  communityManagementModel,
} = require("../../model");

router.post("/create", async (req, res) => {
  try {
    const { terminology_id, sub_terminology_name } = req.body;

    const newSubTerm = await SubTerminology.create({
      terminology_id,
      sub_terminology_name,
    });

    return res.json({
      Status: "Success",
      Message: "Sub Terminology created successfully",
      Data: newSubTerm,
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

// ----------------- LIST -----------------
router.get("/list", async (req, res) => {
  try {
    const { terminology_id } = req.query;
    let filter = { is_active: true };

    // If terminology_id is provided, add it to the filter
    if (terminology_id) {
      filter.terminology_id = terminology_id;
    }

    const subTerms = await SubTerminology.find(filter)
      .populate("terminology_id", "terminology_name")
      .sort({ createdAt: -1 });

    return res.json({
      Status: "Success",
      Message: "Sub Terminology list fetched successfully",
      Data: subTerms,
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

// ----------------- SINGLE -----------------
router.get("/getlist/:id", async (req, res) => {
  try {
    const subTerm = await SubTerminology.findById(req.params.id).populate(
      "terminology_id",
      "terminology_name"
    );

    if (!subTerm) {
      return res.json({
        Status: "Failure",
        Message: "Sub Terminology not found",
        Data: [],
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: "Sub Terminology fetched successfully",
      Data: subTerm,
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

// ----------------- UPDATE -----------------
router.put("/update/:id", async (req, res) => {
  try {
    const { terminology_id, sub_terminology_name, is_active } = req.body;

    const updatedSubTerm = await SubTerminology.findByIdAndUpdate(
      req.params.id,
      { terminology_id, sub_terminology_name, is_active },
      { new: true }
    );

    if (!updatedSubTerm) {
      return res.json({
        Status: "Failure",
        Message: "Sub Terminology not found",
        Data: [],
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: "Sub Terminology updated successfully",
      Data: updatedSubTerm,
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

// ----------------- DELETE -----------------
router.delete("/delete/:id", async (req, res) => {
  try {
    const deletedSubTerm = await SubTerminology.findByIdAndUpdate(
      req.params.id,
      { is_active: false },
      { new: true }
    );

    if (!deletedSubTerm) {
      return res.json({
        Status: "Failure",
        Message: "Sub Terminology not found",
        Data: [],
        Code: 404,
      });
    }

    return res.json({
      Status: "Success",
      Message: "Sub Terminology soft deleted successfully",
      Data: deletedSubTerm,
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

router.get("/list-service-providers", async (req, res) => {
  try {
    // Step 1: Find SERVICE PROVIDER user_type _id
    const serviceProviderType = await userTypeModel
      .findOne({ user_type_name: "SERVICE PROVIDER" })
      .lean();

    if (!serviceProviderType) {
      return res.json({
        Status: "Failure",
        Message: "SERVICE PROVIDER type not found",
        Data: [],
        Code: 404,
      });
    }

    // Step 2: Find all employees with that staff_type
    const employees = await employeeManagementModel
      .find({ staff_type: serviceProviderType._id, is_active: true })
      .populate("staff_type")
      .populate("community_id")
      .sort({ createdAt: -1 });

    return res.json({
      Status: "Success",
      Message: "Service provider list fetched successfully",
      Data: employees,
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

// list sub-terminlogy type
router.get("/list-sub-term-type", async (req, res) => {
  try {
    const { community_id } = req.query;
    let filter = { is_active: true };

    // If terminology_id is provided, add it to the filter
    if (community_id) {
      filter._id = community_id;
    }

    const subTerms = await communityManagementModel.find(filter, {
      sub_terminology_list: 1,
    });

    return res.json({
      Status: "Success",
      Message: "Sub Terminology list fetched successfully",
      Data: subTerms[0]?.sub_terminology_list || [],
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
