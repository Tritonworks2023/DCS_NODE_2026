const express = require("express");
const router = express.Router();

const liabilitiesModel = require("../../model/liabilities.model");
const { default: mongoose } = require("mongoose");

router.post("/create", async (req, res) => {
  try {
    const data = await liabilitiesModel.create(req.body);
    res.status(200).json({
      Status: "Success",
      Message: "Liability created successfully",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      Status: "Failed",
      Message: "Error creating balance sheet",
      Code: 400,
    });
  }
});

router.get("/list", async (req, res) => {
  try {
    const communityId = req.query.community_id;
    const data = await liabilitiesModel.find({ is_active: true }).sort({ createdAt: -1 });
    res.status(200).json({
      Status: "Success",
      Message: "Liability Sheet list fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error fetching balance sheet list",
      Code: 400,
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const data = await liabilitiesModel.findById(req.params.id);
    if (!data) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Record not found",
        Code: 404,
      });
    }
    res.status(200).json({
      Status: "Success",
      Message: "Liability fetched",
      Data: data,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error fetching record",
      Code: 400,
    });
  }
});
router.put("/update/:id", async (req, res) => {
  try {
    const updated = await liabilitiesModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Record not found",
        Code: 404,
      });
    }
    res.status(200).json({
      Status: "Success",
      Message: "Liability updated",
      Data: updated,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error updating record",
      Code: 400,
    });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deleted = await liabilitiesModel.findByIdAndUpdate(req.params.id, { is_active: false }, { new: true });
    if (!deleted) {
      return res.status(404).json({
        Status: "Failed",
        Message: "Record not found",
        Code: 404,
      });
    }
    res.status(200).json({
      Status: "Success",
      Message: "Liability soft deleted",
      Data: deleted,
      Code: 200,
    });
  } catch (error) {
    res.status(400).json({
      Status: "Failed",
      Message: "Error deleting record",
      Code: 400,
    });
  }
});

module.exports = router;
