const express = require("express");
const router = express.Router();

const messageModel = require("../../model/messages.mode");
const { default: mongoose } = require("mongoose");


router.get("/history", async (req, res) => {
  try {
    const { user1, user2, searchKey, skip, limit, sortkey, sortOrder } = req.query;

    const sort = {
      [sortkey || "timestamp"]: !sortOrder || sortOrder === "DESC" ? -1 : 1,
    };

    // Base match condition (messages between two users)
    const matchConditions = {
      $or: [
        { senderId: user1, receiverId: user2 },
        { senderId: user2, receiverId: user1 }
      ]
    };

    // If searchKey is given, add to match condition
    if (searchKey) {
      const searchRegex = new RegExp(searchKey, "i");
      matchConditions.message = searchRegex; // search in "message" field
    }

    const messages = await messageModel.aggregate([
      { $match: matchConditions },
      { $sort: sort }, // sort first
      {
        $facet: {
          pagination: [{ $count: "totalCount" }],
          data: [
            { $skip: Number(skip) || 0 },
            { $limit: Number(limit) || 900 }
          ]
        }
      }
    ]);

    res.json({
      Status: "Success",
      Message: "Messages fetched successfully",
      Data: messages[0],
      Code: 200,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      Status: "Failed",
      Message: "Internal Server Error",
      Data: {},
      Code: 500
    });
  }
});


module.exports = router;
