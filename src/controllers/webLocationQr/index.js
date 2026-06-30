const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");
const mongoose = require("mongoose");
const web_location_qrModel = require("../../model/web_location_qr.model");

// CREATE QR API


router.post("/generate-qr", async (req, res) => {
  try {
    const { community_id, community_name, location } = req.body;

    // Validation
    if (!community_id || !community_name || !location) {
      return res.status(400).json({
        success: false,
        message: "community_id, community_name and location are required",
      });
    }

    // Redirect URL with params
    const link = `http://18.138.189.42/complaintForm?communityId=${community_id}&communityName=${encodeURIComponent(
      community_name
    )}&location=${encodeURIComponent(location)}`;

    // QR should contain ONLY the redirect URL
    const qrImage = await QRCode.toDataURL(link);

    // Save DB
    const saveData = new web_location_qrModel({
      community_id: new mongoose.Types.ObjectId(community_id),
      community_name,
      location,
      qr: qrImage,
      link,
    });

    const result = await saveData.save();

    return res.status(200).json({
     Status: "Success",
      Message: "Qr generated",
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
     Status: "Failed",
      Message: "Qr not generated",
      Data: {},
      Code: 200,
    });
  }
});

// SOFT DELETE QR API
router.delete("/delete-qr/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Check valid ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ID",
      });
    }

    // Soft Delete
    const result = await web_location_qrModel.findByIdAndUpdate(
      id,
      {
        is_active: false,
      },
      {
        new: true,
      }
    );

    // Not Found
    if (!result) {
      return res.status(404).json({
        Status: "Failed",
      Message: "Qr not generated",
      Data: {},
      Code: 200,
      });
    }

    return res.status(200).json({
      Status: "Success",
      Message: "Qr deleted ",
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
});


// GET ALL QR LIST API
router.get("/qr-list", async (req, res) => {
  try {
    const {
      searchKey,
      skip = 0,
      limit = 10,
      sortkey = "createdAt",
      sortOrder = "DESC",
      community_id,
    } = req.query;

    const sort = {
      [sortkey]: sortOrder === "DESC" ? -1 : 1,
    };

    const matchConditions = {
      is_active: true,
    };

    if (community_id) {
      matchConditions.community_id = new mongoose.Types.ObjectId(community_id);
    }

    const searchRegex = searchKey
      ? new RegExp(`.*${searchKey}.*`, "i")
      : null;

    const searchMatch = searchRegex
      ? {
          $or: [
            { location_name: searchRegex }, // 🔥 change based on your fields
            { qr_code: searchRegex },
          ],
        }
      : {};

    const result = await web_location_qrModel.aggregate([
      { $match: matchConditions },

      // 🔍 SEARCH
      ...(searchKey ? [{ $match: searchMatch }] : []),

      // 🔽 SORT
      { $sort: sort },

      // 📄 PAGINATION
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [
            { $skip: Number(skip) || 0 },
            { $limit: Number(limit) || 10 },
          ],
        },
      },
    ]);

    return res.status(200).json({
      Status: "Success",
      Message: "QR list generated",
      Data: result,
      Code: 200,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      Status: "Failed",
      Message: "QR list failed",
      Data: {},
      Code: 500,
    });
  }
});

module.exports = router;